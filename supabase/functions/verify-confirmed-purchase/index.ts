// Supabase Edge Function: verify-confirmed-purchase
//
// Triggered by a Supabase Database Webhook on INSERT into `public.customer_impressions`,
// or invoked directly via POST with `{ id, reviewer_email, product_handle }`.
//
// Queries the Shopify Admin GraphQL API (2025-10) for paid orders matching the reviewer's
// email and checks whether any line item matches the reviewed `product_handle` or one of
// MIRALL's discovery sets (`aspre` / `suau`). When matched, sets `verified_buyer = true`
// while leaving `approved = false` so manual moderation of review copy remains intact.

import { createClient } from 'npm:@supabase/supabase-js@2';

const SHOPIFY_API_VERSION = '2025-10';
const DEFAULT_SHOPIFY_DOMAIN = 'wtrbm9-c0.myshopify.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DISCOVERY_SET_KEYWORDS = ['aspre', 'suau'];

interface WebhookPayload {
  type?: string;
  table?: string;
  schema?: string;
  record?: {
    id?: string;
    reviewer_email?: string;
    reviewer_location?: string | null;
    product_handle?: string;
    verified_buyer?: boolean;
  };
  id?: string;
  reviewer_email?: string;
  reviewer_location?: string | null;
  product_handle?: string;
}

interface ShopifyShippingAddress {
  city?: string | null;
  provinceCode?: string | null;
  country?: string | null;
  countryCodeV2?: string | null;
}

interface ShopifyLineItemNode {
  title?: string | null;
  sku?: string | null;
  product?: {
    id?: string | null;
    handle?: string | null;
    title?: string | null;
  } | null;
}

interface ShopifyOrderNode {
  id: string;
  name?: string | null;
  email?: string | null;
  displayFinancialStatus?: string | null;
  cancelledAt?: string | null;
  shippingAddress?: ShopifyShippingAddress | null;
  lineItems?: {
    edges?: Array<{ node?: ShopifyLineItemNode | null }>;
  } | null;
}

interface ShopifyOrdersResponse {
  data?: {
    orders?: {
      edges?: Array<{ node?: ShopifyOrderNode | null }>;
    } | null;
  } | null;
  errors?: Array<{ message?: string }>;
}

const VERIFY_ORDERS_QUERY = `
  query VerifyConfirmedPurchase($query: String!) {
    orders(first: 25, query: $query, sortKey: CREATED_AT, reverse: true) {
      edges {
        node {
          id
          name
          email
          displayFinancialStatus
          cancelledAt
          shippingAddress {
            city
            provinceCode
            country
            countryCodeV2
          }
          lineItems(first: 50) {
            edges {
              node {
                title
                sku
                product {
                  id
                  handle
                  title
                }
              }
            }
          }
        }
      }
    }
  }
`;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function cleanShopifyDomain(raw: string | undefined): string {
  const cleaned = (raw || '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');
  return cleaned || DEFAULT_SHOPIFY_DOMAIN;
}

async function fetchClientCredentialsToken(
  shopifyDomain: string,
  clientId: string,
  clientSecret: string,
): Promise<string> {
  const tokenEndpoint = `https://${shopifyDomain}/admin/oauth/access_token`;
  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: clientId,
    client_secret: clientSecret,
  });

  const tokenRes = await fetch(tokenEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Accept: 'application/json',
    },
    body: body.toString(),
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text();
    throw new Error(`Shopify OAuth token HTTP ${tokenRes.status}: ${errText}`);
  }

  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  const accessToken = (tokenJson?.access_token || '').trim();
  if (!accessToken) {
    throw new Error('Shopify OAuth response did not include access_token');
  }

  return accessToken;
}

function formatShippingLocation(
  address: ShopifyShippingAddress | null | undefined,
): string | null {
  if (!address) return null;

  const city = (address.city || '').trim();
  const provinceCode = (address.provinceCode || '').trim().toUpperCase();
  const country = (address.country || '').trim();
  const countryCode = (address.countryCodeV2 || '').trim().toUpperCase();

  if (!city) return null;

  if (countryCode === 'US' || countryCode === 'CA') {
    return provinceCode ? `${city}, ${provinceCode}` : city;
  }

  return country ? `${city}, ${country}` : city;
}

function matchLineItem(
  item: ShopifyLineItemNode | null | undefined,
  targetHandle: string,
): 'product_handle' | 'discovery_set' | null {
  if (!item) return null;

  const productHandle = (item.product?.handle || '').trim().toLowerCase();
  const productTitle = (item.product?.title || '').trim().toLowerCase();
  const lineTitle = (item.title || '').trim().toLowerCase();

  if (productHandle && productHandle === targetHandle) {
    return 'product_handle';
  }

  for (const keyword of DISCOVERY_SET_KEYWORDS) {
    if (
      productHandle.includes(keyword) ||
      productTitle.includes(keyword) ||
      lineTitle.includes(keyword)
    ) {
      return 'discovery_set';
    }
  }

  return null;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  // Optional shared webhook secret check if configured in Supabase secrets
  const expectedWebhookSecret = (Deno.env.get('VERIFY_WEBHOOK_SECRET') || '').trim();
  if (expectedWebhookSecret) {
    const providedSecret = (req.headers.get('x-webhook-secret') || '').trim();
    if (providedSecret !== expectedWebhookSecret) {
      return jsonResponse({ error: 'Unauthorized' }, 401);
    }
  }

  const supabaseUrl = (Deno.env.get('SUPABASE_URL') || '').trim();
  const supabaseServiceRoleKey = (Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '').trim();
  const shopifyClientId = (Deno.env.get('SHOPIFY_CLIENT_ID') || '').trim();
  const shopifyClientSecret = (Deno.env.get('SHOPIFY_CLIENT_SECRET') || '').trim();
  const fallbackAdminToken = (Deno.env.get('SHOPIFY_ADMIN_TOKEN') || '').trim();
  const shopifyDomain = cleanShopifyDomain(
    Deno.env.get('SHOPIFY_DOMAIN') || Deno.env.get('VITE_SHOPIFY_DOMAIN'),
  );

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    console.error('[verify-confirmed-purchase] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
    return jsonResponse({ error: 'Server configuration error' }, 500);
  }

  const hasClientCredentials = Boolean(shopifyClientId && shopifyClientSecret);
  if (!hasClientCredentials && !fallbackAdminToken) {
    console.error(
      '[verify-confirmed-purchase] Missing SHOPIFY_CLIENT_ID/SHOPIFY_CLIENT_SECRET or SHOPIFY_ADMIN_TOKEN',
    );
    return jsonResponse(
      { error: 'Shopify Admin credentials are not configured' },
      500,
    );
  }

  let payload: WebhookPayload;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
  }

  const record = payload?.record ?? payload;
  const impressionId = (record?.id || '').trim();
  const reviewerEmail = (record?.reviewer_email || '').trim().toLowerCase();
  const productHandle = (record?.product_handle || '').trim().toLowerCase();

  if (!impressionId || !reviewerEmail || !productHandle) {
    return jsonResponse(
      { error: 'Missing required fields: id, reviewer_email, product_handle' },
      400,
    );
  }

  if (!EMAIL_PATTERN.test(reviewerEmail)) {
    return jsonResponse({ error: 'Invalid reviewer_email format' }, 400);
  }

  if (record?.verified_buyer === true) {
    return jsonResponse({
      verified: true,
      already_verified: true,
      id: impressionId,
      product_handle: productHandle,
    });
  }

  // Prefer fresh OAuth client_credentials token when SHOPIFY_CLIENT_ID + SHOPIFY_CLIENT_SECRET are set
  let shopifyAdminToken = fallbackAdminToken;
  if (hasClientCredentials) {
    try {
      shopifyAdminToken = await fetchClientCredentialsToken(
        shopifyDomain,
        shopifyClientId,
        shopifyClientSecret,
      );
    } catch (err) {
      console.error('[verify-confirmed-purchase] Failed to fetch Shopify OAuth token:', err);
      return jsonResponse({ error: 'Failed to authenticate with Shopify Admin API' }, 502);
    }
  }

  // Strip any quote/control characters before interpolating into Shopify search syntax
  const safeEmailQuery = reviewerEmail.replace(/["'\\\s]/g, '');
  const searchQuery = `email:${safeEmailQuery} financial_status:paid`;

  const shopifyEndpoint = `https://${shopifyDomain}/admin/api/${SHOPIFY_API_VERSION}/graphql.json`;

  let shopifyData: ShopifyOrdersResponse;
  try {
    const shopifyRes = await fetch(shopifyEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': shopifyAdminToken,
      },
      body: JSON.stringify({
        query: VERIFY_ORDERS_QUERY,
        variables: { query: searchQuery },
      }),
    });

    if (!shopifyRes.ok) {
      const errText = await shopifyRes.text();
      console.error(
        `[verify-confirmed-purchase] Shopify Admin API HTTP ${shopifyRes.status}:`,
        errText,
      );
      return jsonResponse({ error: 'Shopify Admin API request failed' }, 502);
    }

    shopifyData = await shopifyRes.json();
    if (shopifyData.errors && shopifyData.errors.length > 0) {
      console.error('[verify-confirmed-purchase] Shopify GraphQL errors:', shopifyData.errors);
      return jsonResponse({ error: 'Shopify GraphQL query returned errors' }, 502);
    }
  } catch (err) {
    console.error('[verify-confirmed-purchase] Network error querying Shopify:', err);
    return jsonResponse({ error: 'Failed to reach Shopify Admin API' }, 502);
  }

  const orderEdges = shopifyData?.data?.orders?.edges || [];
  let matchedBy: 'product_handle' | 'discovery_set' | null = null;
  let matchedOrderName: string | null = null;
  let matchedShippingLocation: string | null = null;

  for (const edge of orderEdges) {
    const order = edge?.node;
    if (!order) continue;

    // Require exact email match, paid financial status, and non-cancelled order
    const orderEmail = (order.email || '').trim().toLowerCase();
    const financialStatus = (order.displayFinancialStatus || '').trim().toUpperCase();
    if (orderEmail !== reviewerEmail) continue;
    if (financialStatus !== 'PAID') continue;
    if (order.cancelledAt) continue;

    const lineEdges = order.lineItems?.edges || [];
    for (const lineEdge of lineEdges) {
      const match = matchLineItem(lineEdge?.node, productHandle);
      if (match) {
        matchedBy = match;
        matchedOrderName = order.name || order.id;
        matchedShippingLocation = formatShippingLocation(order.shippingAddress);
        break;
      }
    }

    if (matchedBy) break;
  }

  if (!matchedBy) {
    return jsonResponse({
      verified: false,
      id: impressionId,
      product_handle: productHandle,
      matched_by: null,
    });
  }

  // Update `verified_buyer = true` (and auto-fill `reviewer_location` only if empty),
  // leaving `approved` untouched for manual moderation.
  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  let existingLocation =
    typeof record?.reviewer_location === 'string'
      ? record.reviewer_location.trim()
      : null;

  if (record?.reviewer_location === undefined && matchedShippingLocation) {
    const { data: currentRow } = await supabaseAdmin
      .from('customer_impressions')
      .select('reviewer_location')
      .eq('id', impressionId)
      .maybeSingle();
    existingLocation = (currentRow?.reviewer_location || '').trim();
  }

  const updateFields: { verified_buyer: boolean; reviewer_location?: string } = {
    verified_buyer: true,
  };

  if (!existingLocation && matchedShippingLocation) {
    updateFields.reviewer_location = matchedShippingLocation;
  }

  const { error: updateError } = await supabaseAdmin
    .from('customer_impressions')
    .update(updateFields)
    .eq('id', impressionId);

  if (updateError) {
    console.error(
      '[verify-confirmed-purchase] Failed to update customer_impressions:',
      updateError,
    );
    return jsonResponse({ error: 'Failed to update impression verification status' }, 500);
  }

  return jsonResponse({
    verified: true,
    id: impressionId,
    product_handle: productHandle,
    matched_by: matchedBy,
    matched_order: matchedOrderName,
    reviewer_location: updateFields.reviewer_location ?? existingLocation ?? null,
  });
});
