'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Property } from '../types';
import { propertyImages } from '../lib/propertyImages';

export function CardPhoto({ property }: { property: Property }) {
  const images = propertyImages(property);
  const [index, setIndex] = useState(0);
  const active = images[index] || property.imageUrl;
  const showGallery = images.length > 1;

  const step = (event: React.MouseEvent, direction: number) => {
    event.stopPropagation();
    setIndex((current) => (current + direction + images.length) % images.length);
  };

  return (
    <div className="relative aspect-16/10 overflow-hidden bg-neutral-100">
      {active ? (
        <img
          src={active}
          alt={`${property.title} photo ${index + 1}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-transparent pointer-events-none" />

      <div className="absolute top-3 left-3 text-[10px] uppercase tracking-wider text-white font-semibold">
        <span className="bg-neutral-950/80 px-2.5 py-1 rounded backdrop-blur-xs">
          {property.zone} · {property.category}
        </span>
      </div>

      {showGallery ? (
        <>
          <button
            type="button"
            onClick={(event) => step(event, -1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-black/55 hover:bg-black text-white border border-white/20 cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(event) => step(event, 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 p-1 rounded-full bg-black/55 hover:bg-black text-white border border-white/20 cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <div className="absolute top-3 right-3 text-[10px] font-mono text-white bg-black/55 px-1.5 py-0.5 rounded">
            {index + 1}/{images.length}
          </div>
        </>
      ) : null}

      <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white pointer-events-none">
        <div>
          <div className="text-xl font-bold tracking-tight font-mono tabular-nums">
            {property.priceDisplay}
          </div>
          <div className="text-[11px] text-neutral-200 font-mono">
            ₹{property.pricePerSqFt.toLocaleString()} / sq.ft
          </div>
        </div>
        <div className="text-right text-[11px] text-neutral-200 font-medium">
          {property.possession}
        </div>
      </div>
    </div>
  );
}
