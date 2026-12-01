import { supabase, isSupabaseConfigured } from '../lib/supabase';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LONGEVITY_OPTIONS = [
  'Intimate (2–4 hrs)',
  'Moderate (4–6 hrs)',
  'Long-lasting (6–8+ hrs)',
  'Eternal (10+ hrs)',
];

export const SILLAGE_OPTIONS = [
  'Skin-close',
  'Moderate',
  'Radiant',
  'Enveloping',
];

/**
 * Fetch approved customer impressions for a product handle from the
 * public `approved_customer_impressions` view (which omits reviewer_email).
 *
 * @param {string} productHandle
 * @returns {Promise<{ impressions: Array<object>, averageRating: number | null, totalCount: number, error: string | null }>}
 */
export async function fetchApprovedImpressions(productHandle) {
  const handle = typeof productHandle === 'string' ? productHandle.trim() : '';
  if (!handle || !isSupabaseConfigured || !supabase) {
    return {
      impressions: [],
      averageRating: null,
      totalCount: 0,
      error: null,
    };
  }

  const { data, error } = await supabase
    .from('approved_customer_impressions')
    .select(
      'id, created_at, product_handle, reviewer_name, reviewer_location, rating, longevity, sillage, impression_title, impression_body, verified_buyer'
    )
    .eq('product_handle', handle)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[MIRALL Impressions] Failed to fetch approved impressions:', error);
    return {
      impressions: [],
      averageRating: null,
      totalCount: 0,
      error: 'Unable to load impressions right now.',
    };
  }

  const impressions = Array.isArray(data) ? data : [];
  const totalCount = impressions.length;
  const averageRating =
    totalCount > 0
      ? Math.round(
          (impressions.reduce((sum, item) => sum + Number(item.rating || 0), 0) / totalCount) * 10
        ) / 10
      : null;

  return {
    impressions,
    averageRating,
    totalCount,
    error: null,
  };
}

/**
 * Validate and submit a new customer impression into `customer_impressions`.
 * Always inserts with `approved: false` and `verified_buyer: false` so every
 * submission enters moderation under Supabase RLS.
 *
 * @param {{
 *   productHandle: string,
 *   reviewerName: string,
 *   reviewerEmail: string,
 *   reviewerLocation?: string | null,
 *   rating: number,
 *   longevity?: string | null,
 *   sillage?: string | null,
 *   impressionTitle?: string | null,
 *   impressionBody: string
 * }} input
 */
export async function submitCustomerImpression(input) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Impressions service is not configured yet. Please try again shortly.');
  }

  const productHandle = (input.productHandle || '').trim();
  const reviewerName = (input.reviewerName || '').trim();
  const reviewerEmail = (input.reviewerEmail || '').trim().toLowerCase();
  const reviewerLocation = input.reviewerLocation ? input.reviewerLocation.trim() : null;
  const rating = Number(input.rating);
  const longevity = input.longevity ? input.longevity.trim() : null;
  const sillage = input.sillage ? input.sillage.trim() : null;
  const impressionTitle = input.impressionTitle ? input.impressionTitle.trim() : null;
  const impressionBody = (input.impressionBody || '').trim();

  if (!productHandle) {
    throw new Error('Missing product identifier.');
  }
  if (!reviewerName || reviewerName.length > 120) {
    throw new Error('Please enter your name (up to 120 characters).');
  }
  if (!EMAIL_PATTERN.test(reviewerEmail) || reviewerEmail.length > 254) {
    throw new Error('Please enter a valid email address.');
  }
  if (reviewerLocation && reviewerLocation.length > 120) {
    throw new Error('Location must be 120 characters or fewer.');
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error('Please select a rating between 1 and 5.');
  }
  if (!impressionBody || impressionBody.length > 4000) {
    throw new Error('Please share your impression before submitting.');
  }
  if (impressionTitle && impressionTitle.length > 160) {
    throw new Error('Title must be 160 characters or fewer.');
  }

  // Intentionally omit .select() because newly inserted rows have approved = false
  // and anon SELECT RLS only allows approved = true.
  const { error } = await supabase.from('customer_impressions').insert([
    {
      product_handle: productHandle,
      reviewer_name: reviewerName,
      reviewer_email: reviewerEmail,
      reviewer_location: reviewerLocation || null,
      rating,
      longevity: longevity || null,
      sillage: sillage || null,
      impression_title: impressionTitle || null,
      impression_body: impressionBody,
      verified_buyer: false,
      approved: false,
    },
  ]);

  if (error) {
    console.error('[MIRALL Impressions] Failed to submit impression:', error);
    throw new Error('We could not submit your impression right now. Please try again.');
  }

  return { success: true };
}
