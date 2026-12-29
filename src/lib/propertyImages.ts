import { Property } from '../types';

export function propertyImages(property: Property | null) {
  if (!property) return [];
  const listed = Array.isArray(property.imageUrls) ? property.imageUrls : [];
  const urls = listed.map((url) => url.trim()).filter(Boolean);
  if (urls.length) return urls;
  return property.imageUrl ? [property.imageUrl] : [];
}
