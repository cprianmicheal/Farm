import React from 'react';

interface PageHeroProps {
  badge?: string;
  title: string;
  description?: string;
  image: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  description,
  image,
  children
}) => {
  const showBadge = badge && !badge.toLowerCase().includes('de luke ezeiji');

  return (
    <div className="w-full">
      {/* Unobstructed Hero Image — ZERO text, pills, or dark overlays over image */}
      <div className="w-full h-[200px] sm:h-[280px] lg:h-[340px] bg-slate-900 overflow-hidden border-b border-slate-200">
        <img
          src={image}
          alt={title}
          fetchPriority="high"
          decoding="async"
          className="hero-img w-full h-full object-cover object-center"
          data-hero="true"
        />
      </div>

      {/* Page Heading, Eyebrow, Description & Action Controls Below Hero Image */}
      <div className="bg-white border-b border-slate-200 py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          {showBadge && (
            <span className="typo-eyebrow text-[#cca159] block">
              {badge}
            </span>
          )}

          <h1 className="typo-hero-h1 text-[#005930] max-w-[22ch]">
            {title}
          </h1>

          {description && (
            <p className="typo-hero-desc text-slate-600 max-w-4xl border-l-4 border-[#005930] pl-4 py-0.5">
              {description}
            </p>
          )}

          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </div>
  );
};


