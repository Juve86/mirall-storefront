import React from 'react';
import { Droplets, Leaf, Sparkles } from 'lucide-react';

export const OurStory = ({ t, onNavigateHome, onExploreCollection }) => {
  return (
    <main className="page-editorial-doc animate-fade-in">
      <div className="container doc-container">
        
        {/* Editorial Breadcrumbs */}
        <div className="editorial-page-breadcrumb">
          <span className="breadcrumb-nav-link" onClick={onNavigateHome}>
            MIRALL
          </span>
          <span className="breadcrumb-nav-sep">/</span>
          <span className="breadcrumb-nav-active">
            {t.ourStoryPageTitle || "OUR STORY"}
          </span>
        </div>

        {/* Header Block matching Privacy, Contact, General */}
        <div className="doc-header-block">
          <h1 className="about-origin-title">
            {t.ourStoryPageTitle || "OUR STORY"}
          </h1>
        </div>


        <div className="doc-policy-sections-wrapper">
          {/* Section 1: Origin: The Balearic Duality */}
          <section className="doc-policy-section">
            <h2 className="doc-section-title">
              01 / {t.ourStoryOriginHeading || "ORIGIN: THE BALEARIC DUALITY"}
            </h2>
            
            <div className="doc-sub-section">
              <p className="doc-policy-text">
                {t.ourStoryOriginP1 || "Born under the luminous, ever-shifting light of the Balearic archipelago, MIRALL exists at the intersection of raw nature and refined modern restraint. Our story begins with a profound connection to the islands—not merely as a geographical origin, but as an olfactory muse where stark limestone cliffs meet the vast azure Mediterranean, and serene pine-scented mornings surrender to the magnetic warmth of island nightfall."}
              </p>
              <p className="doc-policy-text">
                {t.ourStoryOriginP2 || "We capture this elemental duality in every creation: the tension between Mediterranean serenity and nocturnal electricity, ancient botanical heritage and contemporary minimalist aesthetics. Each formulation translates transient memories into enduring emotion, celebrating the unfiltered spirit of Balearic slow living."}
              </p>
            </div>
          </section>

          {/* Section 2: The Craft: Uncompromising Materiality */}
          <section className="doc-policy-section">
            <h2 className="doc-section-title">
              02 / {t.ourStoryCraftHeading || "THE CRAFT: UNCOMPROMISING MATERIALITY"}
            </h2>
            
            <div className="doc-sub-section">
              <p className="doc-policy-text">
                {t.ourStoryCraftIntro || "True luxury is defined by what remains hidden within the bottle. We reject the hurried shortcuts of industrial mass fragrance, choosing instead a deliberate, artisanal approach to olfaction where every ingredient is selected for its purity, expressive depth, and sustainable origin."}
              </p>
            </div>

            <div className="our-story-craft-grid">
              <div className="craft-card">
                <div className="craft-card-icon-wrap">
                  <Droplets size={20} strokeWidth={1.4} />
                </div>
                <h3 className="craft-card-title">
                  {t.ourStoryCraftPoint1Title || "High-Concentration Formulations"}
                </h3>
                <p className="craft-card-text">
                  {t.ourStoryCraftPoint1Text || "Formulated as rich Aigua de Perfum with elevated essential oil percentages, ensuring remarkable longevity, intimate sillage, and evocative skin chemistry that evolves dynamically throughout the day."}
                </p>
              </div>

              <div className="craft-card">
                <div className="craft-card-icon-wrap">
                  <Leaf size={20} strokeWidth={1.4} />
                </div>
                <h3 className="craft-card-title">
                  {t.ourStoryCraftPoint2Title || "Sustainably Sourced Botanical Absolutes"}
                </h3>
                <p className="craft-card-text">
                  {t.ourStoryCraftPoint2Text || "Solar-distilled citrus, wild coastal juniper, sun-baked resins, and rare botanical absolutes gathered responsibly from ethical growers across the Mediterranean and beyond."}
                </p>
              </div>

              <div className="craft-card">
                <div className="craft-card-icon-wrap">
                  <Sparkles size={20} strokeWidth={1.4} />
                </div>
                <h3 className="craft-card-title">
                  {t.ourStoryCraftPoint3Title || "Patient Small-Batch Maceration"}
                </h3>
                <p className="craft-card-text">
                  {t.ourStoryCraftPoint3Text || "Meticulously blended and rested in small artisan batches to allow the complex molecular layers to harmonize into a seamless, enduring composition."}
                </p>
              </div>
            </div>
          </section>

          {/* Section 3: Mindful Luxury: The Beauty of Restraint */}
          <section className="doc-policy-section">
            <h2 className="doc-section-title">
              03 / {t.ourStoryRestraintHeading || "MINDFUL LUXURY: THE BEAUTY OF RESTRAINT"}
            </h2>
            
            <div className="doc-sub-section">
              <p className="doc-policy-text">
                {t.ourStoryRestraintIntro || "In an industry driven by ornate secondary packaging destined for landfills within seconds of opening, MIRALL chooses radical intentionality. We have eliminated outer presentation boxes entirely—redirecting every investment toward exceptional formulation quality, ethical sourcing, and low-impact materiality."}
              </p>
            </div>

            <div className="our-story-pillars-grid">
              <div className="pillar-item">
                <div className="pillar-header">
                  <span className="pillar-badge">I</span>
                  <h3 className="pillar-title">
                    {t.ourStoryPillar1Title || "Recycled & Recyclable Glass"}
                  </h3>
                </div>
                <p className="pillar-text">
                  {t.ourStoryPillar1Text || "Substantial, architectural flacons crafted with high percentages of post-consumer recycled glass, designed for timeless permanence and circular recyclability."}
                </p>
              </div>

              <div className="pillar-item">
                <div className="pillar-header">
                  <span className="pillar-badge">II</span>
                  <h3 className="pillar-title">
                    {t.ourStoryPillar2Title || "Recycled & Ocean-Bound Cap"}
                  </h3>
                </div>
                <p className="pillar-text">
                  {t.ourStoryPillar2Text || "Bespoke vessel overcaps and closure housings engineered exclusively from certified post-consumer recycled (PCR) and ocean-recovered polymers."}
                </p>
              </div>

              <div className="pillar-item">
                <div className="pillar-header">
                  <span className="pillar-badge">III</span>
                  <h3 className="pillar-title">
                    {t.ourStoryPillar3Title || "100% Recycled FSC Paper Labels"}
                  </h3>
                </div>
                <p className="pillar-text">
                  {t.ourStoryPillar3Text || "Tactile, minimalist paper labels composed entirely of certified FSC-recycled wood pulp combined with 100% post-consumer discarded fibers."}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Action / CTA Row */}
        <div className="doc-action-center" style={{ marginTop: '60px' }}>
          <button 
            type="button"
            className="btn-secondary"
            onClick={onExploreCollection}
          >
            <span>{t.viewCollectionBtn || "EXPLORE THE COLLECTION"}</span>
          </button>
        </div>

      </div>
    </main>
  );
};

export default OurStory;
