const SITE_ORIGIN = 'https://www.mirallperfums.com';

const STATIC_ROUTE_SEO = {
  '/': {
    title: 'MIRALL Perfumes | Official Site — Luxury Balearic Fragrances',
    canonicalPath: '/',
  },
  '/feminine': {
    title: 'Feminine Collection — MIRALL Perfumes | Aigua de Perfum',
    canonicalPath: '/feminine',
  },
  '/masculine': {
    title: 'Masculine Collection — MIRALL Perfumes | Aigua de Perfum',
    canonicalPath: '/masculine',
  },
  '/our-story': {
    title: 'Our Story — MIRALL Perfumes',
    canonicalPath: '/our-story',
  },
  '/about': {
    title: 'Our Story — MIRALL Perfumes',
    canonicalPath: '/our-story',
  },
  '/store': {
    title: 'Store — MIRALL Perfumes',
    canonicalPath: '/store',
  },
  '/general': {
    title: 'General Information — MIRALL Perfumes',
    canonicalPath: '/general',
  },
  '/contact': {
    title: 'Contact — MIRALL Perfumes',
    canonicalPath: '/contact',
  },
  '/privacy': {
    title: 'Privacy Policy — MIRALL Perfumes',
    canonicalPath: '/privacy',
  },
};

const PRODUCT_SEO_MAP = {
  'no-1-dolc-fosc': {
    scentName: 'Dolç Fosc',
    fullTitle: 'No 1 - Dolç Fosc',
    price: '118.00',
    image: '/images/no_1_dolc_fosc.jpg',
    description:
      'Dolç Fosc (DOHLSS FAWSK) is warmth turned to shadow. A dark sweetness that opens bright and citrus-lit, then folds inward — spice, smoke, and salt-kissed sugar settling deep into the skin.',
  },
  'no-2-llevant': {
    scentName: 'Llevant',
    fullTitle: 'No 2 - Llevant',
    price: '118.00',
    image: '/images/no_2_llevant.jpg',
    description:
      "Llevant (leh-VAHNT) is named for the easterly wind that sweeps across Mallorca's coast — bright citrus, sea spray, wet stone, moss, musk, and warm amber.",
  },
  'no-3-oratge': {
    scentName: 'Oratge',
    fullTitle: 'No 3 - Oratge',
    price: '123.00',
    image: '/images/no_3_oratge.jpg',
    description:
      'Oratge (oh-RAH-juh) captures the charged, shifting air before a storm over Mallorca — electric aldehydes, saffron, dry woods, Moroccan orris root, amber, and musk.',
  },
  'no-4-caliu': {
    scentName: 'Caliu',
    fullTitle: 'No 4 - Caliu',
    price: '118.00',
    image: '/images/no_4_caliu.jpg',
    description:
      'Caliu (kah-LEE-oo) captures raw Balearic heat — Italian grapefruit and Bulgarian spearmint sparking over Spanish lavender, patchouli, white musk, ambrofix, and dark vanilla absolute.',
  },
  'no-5-fum-negre': {
    scentName: 'Fum Negre',
    fullTitle: 'No 5 - Fum Negre',
    price: '123.00',
    image: '/images/no_5_fum_negre.jpg',
    description:
      'Fum Negre (FOOM NEH-greh) means black smoke — crisp green notes and ambrofix settling into a deep, resinous hush of Vietnamese oud, palo santo, sandalwood, and amyris.',
  },
  'no-6-nuvol-dolc': {
    scentName: 'Núvol Dolç',
    fullTitle: 'No 6 - Núvol Dolç',
    price: '118.00',
    image: '/images/no_6_nuvol_dolc_1.jpg',
    description:
      'Núvol Dolç (NOO-vohl DOHLSS) means sweet cloud — Amalfi lemon and pear drifting into peony, raspberry, soft crème, and skin-close musk.',
  },
  'no-7-vainilla-ombrivola': {
    scentName: 'Vainilla Ombrívola',
    fullTitle: 'No 7 - Vainilla Ombrívola',
    price: '123.00',
    image: '/images/no_7_vainilla_ombrivola.jpg',
    description:
      'Vainilla Ombrívola (vy-NEE-lyuh ohm-BREE-voh-luh) is shadowed vanilla — dry cedarwood and dark vanilla layered with Comoros ylang ylang, magnolia, white chocolate, and musk.',
  },
  'no-8-cirera-fosca': {
    scentName: 'Cirera Fosca',
    fullTitle: 'No 8 - Cirera Fosca',
    price: '123.00',
    image: '/images/no_8_cirera_fosca.jpg',
    description:
      'Cirera Fosca (see-REH-ruh FAWS-kuh) — dark cherry liqueur and candied sugar softened by mochi and jasmine over sandalwood and moss.',
  },
  'no-9-calo': {
    scentName: 'Caló',
    fullTitle: 'No 9 - Caló',
    price: '118.00',
    image: '/images/no_9_calo.jpg',
    description:
      'Caló (kah-LOH) is a hidden Balearic cove — sparkling red mandarin and aldehydes settling into orris butter, Tunisian orange flower absolute, vetiver, and white musk.',
  },
  'no-10-flor-de-nit': {
    scentName: 'Flor de Nit',
    fullTitle: 'No 10 - Flor de Nit',
    price: '123.00',
    image: '/images/no_10_flor_de_nit.jpg',
    description:
      'Flor de Nit (FLOR duh NEET) — the night flower — freshly cut green notes and narcotic tuberose weaving through apricot, magnolia, crème, and skin-close musk.',
  },
  'aspre-discovery-set': {
    scentName: 'Aspre Discovery Set',
    fullTitle: 'Aspre Discovery Set',
    price: '48.00',
    image: '/images/discovery_set.jpg',
    description:
      'Aspre Discovery Set — five 2ml Aigua de Perfum spray vials of MIRALL fragrances No 01 through No 05.',
  },
  'suau-discovery-set': {
    scentName: 'Suau Discovery Set',
    fullTitle: 'Suau Discovery Set',
    price: '48.00',
    image: '/images/discovery_set.jpg',
    description:
      'Suau Discovery Set — five 2ml Aigua de Perfum spray vials of MIRALL fragrances No 06 through No 10.',
  },
};

function isStagingHost(hostname) {
  const host = (hostname || '').trim().toLowerCase();
  return host.endsWith('.pages.dev') || host.endsWith('.myshopify.com');
}

function getRouteSeo(pathname) {
  const cleanPath = (pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  const productMatch = cleanPath.match(/^\/product\/([^/]+)$/);
  if (productMatch) {
    const handle = productMatch[1];
    const prod = PRODUCT_SEO_MAP[handle];
    if (prod) {
      return {
        title: `${prod.scentName} — MIRALL Perfumes | Aigua de Perfum`,
        description: prod.description,
        canonicalHref: `${SITE_ORIGIN}/product/${handle}`,
        productJsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: prod.fullTitle,
          description: prod.description,
          sku: handle,
          image: [`${SITE_ORIGIN}${prod.image}`],
          url: `${SITE_ORIGIN}/product/${handle}`,
          brand: {
            '@type': 'Brand',
            name: 'MIRALL Perfumes',
          },
          offers: {
            '@type': 'Offer',
            url: `${SITE_ORIGIN}/product/${handle}`,
            priceCurrency: 'USD',
            price: prod.price,
            availability: 'https://schema.org/InStock',
          },
        },
      };
    }
  }

  const staticSeo = STATIC_ROUTE_SEO[cleanPath];
  if (staticSeo) {
    return {
      title: staticSeo.title,
      description: null,
      canonicalHref: `${SITE_ORIGIN}${staticSeo.canonicalPath}`,
      productJsonLd: null,
    };
  }

  return null;
}

export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.pathname === '/MMW-2.mp3') {
    try {
      const assetRequest = new Request(new URL('/MMW-2.mp3', url.origin).toString(), {
        method: 'GET',
      });
      const assetResponse = context.env?.ASSETS
        ? await context.env.ASSETS.fetch(assetRequest)
        : await context.next(assetRequest);

      if (!assetResponse || !assetResponse.ok) {
        return assetResponse || context.next();
      }

      const arrayBuffer = await assetResponse.arrayBuffer();
      const total = arrayBuffer.byteLength;
      const isHead = context.request.method === 'HEAD';
      const rangeHeader =
        context.request.headers.get('Range') || context.request.headers.get('range');

      const baseHeaders = {
        'Content-Type': 'audio/mpeg',
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Access-Control-Allow-Origin': '*',
      };

      if (rangeHeader) {
        const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
        if (match) {
          let start = match[1] ? parseInt(match[1], 10) : 0;
          let end = match[2] ? parseInt(match[2], 10) : total - 1;

          if (!match[1] && match[2]) {
            const suffixLength = parseInt(match[2], 10);
            start = Math.max(0, total - suffixLength);
            end = total - 1;
          }

          if (end >= total) {
            end = total - 1;
          }

          if (isNaN(start) || isNaN(end) || start > end || start < 0 || start >= total) {
            return new Response(null, {
              status: 416,
              headers: {
                ...baseHeaders,
                'Content-Range': `bytes */${total}`,
              },
            });
          }

          const chunkLength = end - start + 1;
          const body = isHead ? null : arrayBuffer.slice(start, end + 1);

          return new Response(body, {
            status: 206,
            headers: {
              ...baseHeaders,
              'Content-Range': `bytes ${start}-${end}/${total}`,
              'Content-Length': String(chunkLength),
            },
          });
        }
      }

      return new Response(isHead ? null : arrayBuffer, {
        status: 200,
        headers: {
          ...baseHeaders,
          'Content-Length': String(total),
        },
      });
    } catch {
      return context.next();
    }
  }

  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';
  const staging = isStagingHost(url.hostname);

  if (!contentType.includes('text/html')) {
    if (!staging) return response;
    const headers = new Headers(response.headers);
    headers.set('X-Robots-Tag', 'noindex, nofollow');
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  const headers = new Headers(response.headers);
  headers.set('Content-Language', 'en-US');
  if (staging) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  const routeSeo = getRouteSeo(url.pathname);
  const rewrittenBase = new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });

  if (typeof HTMLRewriter === 'undefined' || (!routeSeo && !staging)) {
    return rewrittenBase;
  }

  let rewriter = new HTMLRewriter();

  if (routeSeo?.title) {
    rewriter = rewriter.on('title', {
      element(el) {
        el.setInnerContent(routeSeo.title);
      },
    });
  }

  if (routeSeo?.canonicalHref) {
    rewriter = rewriter.on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', routeSeo.canonicalHref);
      },
    });
  }

  if (routeSeo?.description) {
    rewriter = rewriter.on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', routeSeo.description);
      },
    });
  }

  if (staging || routeSeo?.productJsonLd) {
    rewriter = rewriter.on('head', {
      element(el) {
        if (staging) {
          el.append('<meta name="robots" content="noindex, nofollow" />', {
            html: true,
          });
        }
        if (routeSeo?.productJsonLd) {
          const jsonStr = JSON.stringify(routeSeo.productJsonLd).replace(/</g, '\\u003c');
          el.append(
            `<script id="mirall-product-jsonld" type="application/ld+json">${jsonStr}</script>`,
            { html: true },
          );
        }
      },
    });
  }

  return rewriter.transform(rewrittenBase);
}
