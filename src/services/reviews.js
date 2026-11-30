/**
 * Customer reviews.
 *
 * Returns real reviews only. Until a review provider (e.g. Judge.me) is
 * connected this returns an empty list, and the "Customer Impressions"
 * section on product pages stays hidden.
 *
 * Expected review shape (what App.jsx renders):
 *   { id, author, location, rating, title, text }
 *
 * To connect Judge.me later, fetch that product's reviews here and map them
 * to this shape. Use product.shopifyId to look up the matching Shopify product.
 */
export const getReviews = (/* productId */) => [];
