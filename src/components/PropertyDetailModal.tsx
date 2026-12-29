import React, { useEffect, useState } from 'react';
import { Property } from '../types';
import { propertyImages } from '../lib/propertyImages';
import { X, MapPin, ShieldCheck, Check, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
  onBookVisit: (property: Property) => void;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  onClose,
  onBookVisit
}) => {
  const images = propertyImages(property);
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  useEffect(() => {
    setIndex(0);
  }, [property?.id]);

  useEffect(() => {
    if (!property) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (images.length < 2) return;
      if (event.key === 'ArrowRight') setIndex((current) => (current + 1) % images.length);
      if (event.key === 'ArrowLeft') setIndex((current) => (current - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [property, images.length, onClose]);

  if (!property) return null;

  const active = images[index] || property.imageUrl;
  const showGallery = images.length > 1;

  const step = (direction: number) => {
    if (!showGallery) return;
    setIndex((current) => (current + direction + images.length) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/60 p-3 sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={property.title}
        className="relative flex w-full max-w-xl min-h-0 max-h-[min(100%,34rem)] flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-20 p-1.5 rounded-full bg-black/70 hover:bg-black text-white transition-colors cursor-pointer border border-white/25"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Compact gallery. imageUrls stay in sheet order. */}
        <div className="shrink-0 bg-neutral-950">
          <div
            className="relative h-36 max-h-[26vh] sm:h-40 bg-neutral-900"
            onTouchStart={(event) => setTouchStart(event.changedTouches[0].clientX)}
            onTouchEnd={(event) => {
              if (touchStart === null) return;
              const delta = event.changedTouches[0].clientX - touchStart;
              if (delta > 40) step(-1);
              if (delta < -40) step(1);
              setTouchStart(null);
            }}
          >
            {active ? (
              <img
                src={active}
                alt={`${property.title} photo ${index + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25 pointer-events-none" />

            <div className="absolute top-2.5 left-2.5 right-12 flex flex-wrap items-center gap-1.5">
              <span className="bg-neutral-900/90 text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-sm border border-neutral-700 backdrop-blur-xs">
                {property.zone} · {property.category}
              </span>
              <span className="bg-white/90 text-neutral-900 text-[10px] font-mono font-medium px-2 py-0.5 rounded-sm shadow-xs backdrop-blur-xs">
                RERA: {property.reraId}
              </span>
            </div>

            {showGallery ? (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/55 hover:bg-black text-white border border-white/20 cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/55 hover:bg-black text-white border border-white/20 cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="absolute top-2.5 right-12 text-[10px] font-mono text-white bg-black/55 px-1.5 py-0.5 rounded-sm border border-white/15">
                  {index + 1}/{images.length}
                </div>
              </>
            ) : null}

            <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-3 text-white">
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-neutral-300 font-semibold truncate">{property.developer}</div>
                <h2 className="text-lg sm:text-2xl font-light text-white font-['Cormorant_Garamond',serif] tracking-tight leading-tight truncate">
                  {property.title}
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-neutral-200 mt-0.5">
                  <MapPin className="w-3 h-3 text-neutral-300 shrink-0" />
                  <span className="truncate">{property.locality}, Chennai Metro</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-lg sm:text-2xl font-normal font-['Cormorant_Garamond',serif] text-white tabular-nums leading-none">
                  {property.priceDisplay}
                </div>
                <div className="text-[10px] text-neutral-300 font-mono mt-0.5">
                  ₹{property.pricePerSqFt.toLocaleString()} / sq.ft
                </div>
              </div>
            </div>
          </div>

          {showGallery ? (
            <div className="flex gap-1.5 overflow-x-auto px-2.5 py-1.5 bg-neutral-950">
              {images.map((url, photoIndex) => (
                <button
                  key={`${url}-${photoIndex}`}
                  type="button"
                  onClick={() => setIndex(photoIndex)}
                  className={`shrink-0 h-9 w-14 rounded-sm overflow-hidden border cursor-pointer ${
                    photoIndex === index ? 'border-white' : 'border-white/20 opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`Show photo ${photoIndex + 1}`}
                >
                  <img src={url} alt="" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Modal Content Body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 space-y-4">
          
          {/* Quick Specifications Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-neutral-50 rounded-lg border border-neutral-200 text-xs">
            <div>
              <span className="text-neutral-500 block uppercase font-bold text-[10px] tracking-wider">Configuration</span>
              <span className="text-neutral-900 font-semibold text-sm">
                {property.bhk > 0 ? `${property.bhk} BHK Residence` : property.category === 'Farm Land' ? 'Organic Farm Land' : 'Residential Plot'}
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block uppercase font-bold text-[10px] tracking-wider">Super Built-up Area</span>
              <span className="text-neutral-900 font-semibold text-sm font-mono tabular-nums">
                {property.areaSqFt} Sq.Ft
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block uppercase font-bold text-[10px] tracking-wider">Possession Timeline</span>
              <span className="text-neutral-900 font-semibold text-sm">
                {property.possession}
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block uppercase font-bold text-[10px] tracking-wider">Institutional Rebate</span>
              <span className="text-neutral-900 font-semibold text-sm font-mono">
                Up to ₹1,00,000
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest mb-2 font-mono">
              Development Overview
            </h3>
            <p className="text-sm text-neutral-700 leading-relaxed font-light">
              {property.description}
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest mb-2.5 font-mono">
              Key Architectural Highlights
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {property.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-neutral-700">
                  <Check className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities Grid */}
          <div>
            <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-widest mb-2.5 font-mono">
              Clubhouse & Estate Amenities
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {property.amenities.map((amenity, idx) => (
                <span
                  key={idx}
                  className="bg-neutral-100 text-neutral-800 border border-neutral-200 px-3 py-1.5 rounded-sm font-medium text-[11px]"
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          {/* TERVOONE Buyer Assurance Card */}
          <div className="p-4 bg-neutral-900 text-white rounded-lg flex items-start gap-3 border border-neutral-800">
            <ShieldCheck className="w-5 h-5 text-neutral-300 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-semibold text-white uppercase tracking-wider block">
                The TERVOONE Direct-Promoter Standard
              </span>
              <p className="text-neutral-300 mt-1 leading-relaxed font-light">
                Your enquiry is never sold as a commercial lead. You receive direct promoter pricing, chauffeured site visit inspection, verified legal title certificates, and verified community rewards upon settlement.
              </p>
            </div>
          </div>

        </div>

        {/* Modal Footer Controls */}
        <div className="shrink-0 p-3 bg-neutral-50 border-t border-neutral-200 flex items-center justify-end gap-3">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 rounded-sm transition-colors cursor-pointer"
            >
              Back
            </button>
            <button
              onClick={() => {
                onClose();
                onBookVisit(property);
              }}
              className="flex-1 sm:flex-initial px-5 py-2.5 text-xs sm:text-sm font-medium text-white bg-neutral-950 hover:bg-neutral-800 rounded-sm transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Enquire</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
