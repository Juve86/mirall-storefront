import React, { useState, useEffect, useId } from 'react';
import { Plus, Minus } from 'lucide-react';
import {
  fetchApprovedImpressions,
  submitCustomerImpression,
  LONGEVITY_OPTIONS,
  SILLAGE_OPTIONS,
} from '../services/reviews';

const JSON_LD_SCRIPT_ID = 'mirall-product-aggregate-rating-jsonld';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LOCALE_MAP = {
  ENG: 'en-US',
  CAT: 'ca-ES',
  ESP: 'es-ES',
  FRA: 'fr-FR',
};

function formatImpressionMonthYear(isoString, language = 'ENG') {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(LOCALE_MAP[language] || 'en-US', {
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return date.toLocaleDateString();
  }
}

function formatConciseSpecValue(value) {
  if (!value) return '';
  return String(value).replace(/\s*\([^)]*\)/g, '').trim();
}

function resolveAbsoluteUrl(url) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}${url.startsWith('/') ? '' : '/'}${url}`;
  }
  return url;
}

function RatingGlyph({ filled, half = false, size = 12 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="impression-star-svg"
    >
      {half ? (
        <>
          <path
            d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z"
            fill="none"
            stroke="#140F0F"
            strokeWidth="1.4"
            strokeLinejoin="miter"
          />
          <path
            d="M12 2.4l-2.92 5.92-6.53.95 4.72 4.6-1.11 6.5L12 17.3V2.4z"
            fill="#140F0F"
          />
        </>
      ) : (
        <path
          d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z"
          fill={filled ? '#140F0F' : 'none'}
          stroke="#140F0F"
          strokeWidth="1.4"
          strokeLinejoin="miter"
        />
      )}
    </svg>
  );
}

function RatingDisplay({ value, size = 12 }) {
  const safeVal = Number(value) || 0;
  return (
    <span
      className="impressions-stars"
      aria-label={`${safeVal} out of 5`}
      role="img"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = safeVal >= star - 0.25;
        const isHalf = !isFilled && safeVal >= star - 0.75;
        return (
          <RatingGlyph
            key={star}
            filled={isFilled}
            half={isHalf}
            size={size}
          />
        );
      })}
    </span>
  );
}

export function CustomerImpressions({
  product,
  selectedVariant,
  isOpen,
  onToggle,
  t = {},
  selectedLanguage = 'ENG',
}) {
  const formIdPrefix = useId();
  const productHandle = product?.handle || '';

  const [impressions, setImpressions] = useState([]);
  const [averageRating, setAverageRating] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerEmail, setReviewerEmail] = useState('');
  const [reviewerLocation, setReviewerLocation] = useState('');
  const [impressionTitle, setImpressionTitle] = useState('');
  const [longevity, setLongevity] = useState('');
  const [sillage, setSillage] = useState('');
  const [impressionBody, setImpressionBody] = useState('');

  // Reset form and fetch approved impressions whenever the active product changes
  useEffect(() => {
    let isCancelled = false;

    setFormOpen(false);
    setSubmitted(false);
    setFormError(null);
    setRating(0);
    setHoverRating(0);
    setReviewerName('');
    setReviewerEmail('');
    setReviewerLocation('');
    setImpressionTitle('');
    setLongevity('');
    setSillage('');
    setImpressionBody('');

    if (!productHandle) {
      setImpressions([]);
      setAverageRating(null);
      setTotalCount(0);
      setFetchError(null);
      setIsLoading(false);
      return undefined;
    }

    setIsLoading(true);
    setFetchError(null);

    fetchApprovedImpressions(productHandle).then((result) => {
      if (isCancelled) return;
      setImpressions(result.impressions);
      setAverageRating(result.averageRating);
      setTotalCount(result.totalCount);
      setFetchError(result.error);
      setIsLoading(false);
    });

    return () => {
      isCancelled = true;
    };
  }, [productHandle]);

  // Dynamically inject valid AggregateRating JSON-LD into <head> ONLY when >= 1 approved impression exists
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const removeExistingScript = () => {
      const existing = document.getElementById(JSON_LD_SCRIPT_ID);
      if (existing && existing.parentNode) {
        existing.parentNode.removeChild(existing);
      }
    };

    removeExistingScript();

    if (!product || !productHandle || totalCount < 1 || averageRating === null) {
      return removeExistingScript;
    }

    const priceAmount =
      selectedVariant?.price?.amount ||
      product.priceRange?.minVariantPrice?.amount ||
      null;
    const priceCurrency =
      selectedVariant?.price?.currencyCode ||
      product.priceRange?.minVariantPrice?.currencyCode ||
      'USD';
    const isAvailable =
      selectedVariant?.availableForSale !== undefined
        ? Boolean(selectedVariant.availableForSale)
        : true;

    const imageUrls = (product.images || [])
      .map((img) => resolveAbsoluteUrl(img?.url))
      .filter(Boolean);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      ...(product.description ? { description: product.description } : {}),
      sku: productHandle,
      ...(imageUrls.length > 0 ? { image: imageUrls } : {}),
      ...(typeof window !== 'undefined' && window.location?.href
        ? { url: window.location.href }
        : {}),
      brand: {
        '@type': 'Brand',
        name: 'MIRALL',
      },
      ...(priceAmount !== null
        ? {
            offers: {
              '@type': 'Offer',
              priceCurrency,
              price: Number.parseFloat(priceAmount).toFixed(2),
              availability: isAvailable
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            },
          }
        : {}),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: Number(averageRating.toFixed(1)),
        reviewCount: totalCount,
        bestRating: 5,
        worstRating: 1,
      },
    };

    const script = document.createElement('script');
    script.id = JSON_LD_SCRIPT_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return removeExistingScript;
  }, [product, productHandle, selectedVariant, averageRating, totalCount]);

  const handleToggleForm = () => {
    setFormError(null);
    if (!formOpen) {
      setSubmitted(false);
    }
    setFormOpen((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = reviewerName.trim();
    const trimmedEmail = reviewerEmail.trim();
    const trimmedLocation = reviewerLocation.trim();
    const trimmedBody = impressionBody.trim();
    const trimmedTitle = impressionTitle.trim();

    if (rating < 1 || rating > 5) {
      setFormError('Please select a rating from 1 to 5.');
      return;
    }
    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!trimmedBody) {
      setFormError('Please share your impression before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitCustomerImpression({
        productHandle,
        reviewerName: trimmedName,
        reviewerEmail: trimmedEmail,
        reviewerLocation: trimmedLocation || null,
        rating,
        longevity: longevity || null,
        sillage: sillage || null,
        impressionTitle: trimmedTitle || null,
        impressionBody: trimmedBody,
      });

      setSubmitted(true);
      setFormOpen(false);
      setRating(0);
      setHoverRating(0);
      setReviewerName('');
      setReviewerEmail('');
      setReviewerLocation('');
      setImpressionTitle('');
      setLongevity('');
      setSillage('');
      setImpressionBody('');
    } catch (err) {
      setFormError(err?.message || 'Unable to submit your impression right now.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeStarValue = hoverRating || rating;

  return (
    <div className="accordion-item impressions-accordion-item">
      <button
        type="button"
        className="accordion-header impressions-accordion-header"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span>
          {t.pdpCustomerImpressionsHeading || 'Customer Impressions'}
          {!isOpen && totalCount > 0 ? ` (${totalCount})` : ''}
        </span>
        <span className="accordion-icon">
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      {isOpen && (
        <div className="accordion-content animate-fade-in impressions-content">
          {/* Quiet Summary & Share Trigger */}
          <div className="impressions-summary-bar">
            {isLoading ? (
              <span className="impressions-muted-note">
                {t.pdpImpressionsLoading || 'Loading impressions...'}
              </span>
            ) : totalCount > 0 && averageRating !== null ? (
              <div className="impressions-aggregate">
                <span className="impressions-aggregate-score">
                  {averageRating.toFixed(1)}
                </span>
                <RatingDisplay value={averageRating} size={12} />
                <span className="impressions-aggregate-count">
                  ({totalCount})
                </span>
              </div>
            ) : (
              <span className="impressions-muted-note">
                {t.pdpImpressionsEmpty ||
                  'No impressions yet. Be the first to share your experience.'}
              </span>
            )}

            <button
              type="button"
              className="impressions-share-trigger"
              onClick={handleToggleForm}
              aria-expanded={formOpen}
            >
              {formOpen
                ? t.pdpImpressionsCloseForm || 'Close'
                : t.pdpImpressionsShareBtn || 'Share an Impression'}
            </button>
          </div>

          {fetchError && (
            <p className="impressions-error-note" role="alert">
              {fetchError}
            </p>
          )}

          {/* Quiet Moderation Confirmation Message */}
          {submitted && (
            <div className="impressions-confirmation" role="status" aria-live="polite">
              {t.pdpImpressionsFormSuccess ||
                'Thank you. Your impression has been received and will appear once reviewed.'}
            </div>
          )}

          {/* Minimalist Inline Submission Panel */}
          {formOpen && (
            <form
              className="impressions-form-panel"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="impressions-form-field">
                <span className="impressions-form-label">
                  {t.pdpImpressionsFormRating || 'Rating'} *
                </span>
                <div
                  className="impressions-rating-picker"
                  role="radiogroup"
                  aria-label={t.pdpImpressionsFormRating || 'Rating'}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((value) => {
                    const isSelected = rating === value;
                    const isLit = value <= activeStarValue;
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        aria-label={`${value} out of 5`}
                        className={`impressions-rating-btn ${isLit ? 'active' : ''}`}
                        onMouseEnter={() => setHoverRating(value)}
                        onClick={() => setRating(value)}
                      >
                        <RatingGlyph filled={isLit} size={16} />
                      </button>
                    );
                  })}
                  {activeStarValue > 0 && (
                    <span className="impressions-rating-readout">
                      {activeStarValue} / 5
                    </span>
                  )}
                </div>
              </div>

              <div className="impressions-form-row">
                <div className="impressions-form-field">
                  <label
                    className="impressions-form-label"
                    htmlFor={`${formIdPrefix}-name`}
                  >
                    {t.pdpImpressionsFormName || 'Name'} *
                  </label>
                  <input
                    id={`${formIdPrefix}-name`}
                    type="text"
                    className="impressions-input"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    maxLength={120}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="impressions-form-field">
                  <label
                    className="impressions-form-label"
                    htmlFor={`${formIdPrefix}-email`}
                  >
                    {t.pdpImpressionsFormEmail || 'Email'} *
                    <span className="impressions-label-hint">
                      {t.pdpImpressionsFormEmailHint || 'Private — never published'}
                    </span>
                  </label>
                  <input
                    id={`${formIdPrefix}-email`}
                    type="email"
                    className="impressions-input"
                    value={reviewerEmail}
                    onChange={(e) => setReviewerEmail(e.target.value)}
                    maxLength={254}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="impressions-form-row">
                <div className="impressions-form-field">
                  <label
                    className="impressions-form-label"
                    htmlFor={`${formIdPrefix}-location`}
                  >
                    {t.pdpImpressionsFormLocation || 'City / Location (optional)'}
                  </label>
                  <input
                    id={`${formIdPrefix}-location`}
                    type="text"
                    className="impressions-input"
                    value={reviewerLocation}
                    onChange={(e) => setReviewerLocation(e.target.value)}
                    placeholder={
                      t.pdpImpressionsFormLocationPlaceholder || 'e.g. Los Angeles'
                    }
                    maxLength={120}
                    autoComplete="address-level2"
                  />
                </div>

                <div className="impressions-form-field">
                  <label
                    className="impressions-form-label"
                    htmlFor={`${formIdPrefix}-title`}
                  >
                    {t.pdpImpressionsFormTitle || 'Title (optional)'}
                  </label>
                  <input
                    id={`${formIdPrefix}-title`}
                    type="text"
                    className="impressions-input"
                    value={impressionTitle}
                    onChange={(e) => setImpressionTitle(e.target.value)}
                    maxLength={160}
                  />
                </div>
              </div>

              <div className="impressions-form-field">
                <span className="impressions-form-label">
                  {t.pdpImpressionsFormLongevity || 'Longevity (optional)'}
                </span>
                <div className="impressions-pill-group">
                  {LONGEVITY_OPTIONS.map((option) => {
                    const isSelected = longevity === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`impressions-pill-btn ${isSelected ? 'selected' : ''}`}
                        aria-pressed={isSelected}
                        onClick={() => setLongevity(isSelected ? '' : option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="impressions-form-field">
                <span className="impressions-form-label">
                  {t.pdpImpressionsFormSillage || 'Sillage (optional)'}
                </span>
                <div className="impressions-pill-group">
                  {SILLAGE_OPTIONS.map((option) => {
                    const isSelected = sillage === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`impressions-pill-btn ${isSelected ? 'selected' : ''}`}
                        aria-pressed={isSelected}
                        onClick={() => setSillage(isSelected ? '' : option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="impressions-form-field">
                <label
                  className="impressions-form-label"
                  htmlFor={`${formIdPrefix}-body`}
                >
                  {t.pdpImpressionsFormBody || 'Your Impression'} *
                </label>
                <textarea
                  id={`${formIdPrefix}-body`}
                  className="impressions-textarea"
                  rows={4}
                  value={impressionBody}
                  onChange={(e) => setImpressionBody(e.target.value)}
                  placeholder={
                    t.pdpImpressionsFormBodyPlaceholder ||
                    'Share how it opens, settles on skin, or the mood it evokes...'
                  }
                  maxLength={4000}
                  required
                />
              </div>

              {formError && (
                <p className="impressions-error-note" role="alert">
                  {formError}
                </p>
              )}

              <div className="impressions-form-actions">
                <button
                  type="submit"
                  className="impressions-submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting
                    ? t.pdpImpressionsFormSubmitting || 'Submitting...'
                    : t.pdpImpressionsFormSubmit || 'Submit Impression'}
                </button>
              </div>
            </form>
          )}

          {/* Quiet 2-Column Editorial Impressions List */}
          {impressions.length > 0 && (
            <div className="impressions-list">
              {impressions.map((entry) => {
                const formattedMonthYear = formatImpressionMonthYear(
                  entry.created_at,
                  selectedLanguage
                );
                const locationText = (entry.reviewer_location || '').trim();
                const attributionHeading = locationText
                  ? `${entry.reviewer_name}, ${locationText}`
                  : entry.reviewer_name;
                const conciseLongevity = formatConciseSpecValue(entry.longevity);
                const conciseSillage = formatConciseSpecValue(entry.sillage);
                const hasSpecs = Boolean(conciseLongevity || conciseSillage);

                return (
                  <article className="impression-card" key={entry.id}>
                    {/* Left Column: Attribution */}
                    <div className="impression-attribution">
                      <div className="impression-author-line">
                        {attributionHeading}
                      </div>
                      {(entry.verified_buyer === true || formattedMonthYear) && (
                        <div className="impression-submeta-line">
                          {entry.verified_buyer === true && (
                            <span>
                              {t.pdpImpressionsVerified || 'Confirmed Purchase'}
                            </span>
                          )}
                          {entry.verified_buyer === true && formattedMonthYear && (
                            <span className="impression-meta-dot" aria-hidden="true">
                              ·
                            </span>
                          )}
                          {formattedMonthYear && (
                            <time dateTime={entry.created_at}>
                              {formattedMonthYear}
                            </time>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Right Column: Impression */}
                    <div className="impression-main">
                      {entry.impression_title && (
                        <h5 className="impression-card-title">
                          {entry.impression_title}
                        </h5>
                      )}

                      <div className="impression-card-rating">
                        <RatingDisplay value={entry.rating} size={12} />
                      </div>

                      <p className="impression-card-body">
                        {entry.impression_body}
                      </p>

                      {hasSpecs && (
                        <div className="impression-inline-specs">
                          {conciseLongevity && (
                            <span className="impression-spec-item">
                              <span className="impression-spec-label">
                                {t.pdpImpressionsLongevity || 'Longevity'}
                              </span>{' '}
                              <span className="impression-spec-value">
                                {conciseLongevity}
                              </span>
                            </span>
                          )}
                          {conciseLongevity && conciseSillage && (
                            <span className="impression-spec-sep" aria-hidden="true">
                              ·
                            </span>
                          )}
                          {conciseSillage && (
                            <span className="impression-spec-item">
                              <span className="impression-spec-label">
                                {t.pdpImpressionsSillage || 'Sillage'}
                              </span>{' '}
                              <span className="impression-spec-value">
                                {conciseSillage}
                              </span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
