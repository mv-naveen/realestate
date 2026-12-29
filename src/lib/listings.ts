import { Property } from '../types';

export type LabeledValue = { value: string; label: string };

export type SheetDropdowns = {
  category: string[];
  zone: string[];
  price: LabeledValue[];
  sort: LabeledValue[];
};

export type ListingQuery = {
  category?: string;
  zone?: string;
  price?: string;
  bhk?: string;
  q?: string;
  sort?: string;
};

export async function fetchDropdowns(signal?: AbortSignal): Promise<SheetDropdowns> {
  const response = await fetch('/api/dropdowns', { signal, cache: 'no-store' });
  const data = await response.json();
  if (!data.success || !data.dropdowns) {
    throw new Error(data.error || 'Could not load filters');
  }
  return data.dropdowns;
}

export async function fetchListings(query: ListingQuery, signal?: AbortSignal) {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value && value !== 'all') params.set(key, value);
  });
  const response = await fetch(`/api/listings?${params.toString()}`, { signal, cache: 'no-store' });
  const data = await response.json();
  if (!data.success) throw new Error(data.error || 'Could not load properties');
  return {
    total: Number(data.total) || 0,
    properties: ((data.properties || []) as Property[]).map(withImages)
  };
}

function withImages(property: Property): Property {
  const listed = Array.isArray(property.imageUrls) ? property.imageUrls : [];
  const imageUrls = listed.map((url) => String(url || '').trim()).filter(Boolean);
  const urls = imageUrls.length ? imageUrls : (property.imageUrl ? [property.imageUrl] : []);
  return {
    ...property,
    imageUrl: urls[0] || '',
    imageUrls: urls
  };
}
