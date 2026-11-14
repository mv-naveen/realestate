'use client';

import { useSearchParams } from 'next/navigation';
import { PropertyList } from '../../src/components/PropertyList';
import { useSite } from '../../src/site/SiteContext';

export function PropertiesView() {
  const params = useSearchParams();
  const { openSiteVisit, inspectProperty } = useSite();
  const bhkParam = params.get('bhk');
  const bhkNumber = bhkParam ? Number(bhkParam) : NaN;

  return (
    <PropertyList
      initialCategory={params.get('category') || 'all'}
      initialZone={params.get('zone') || 'all'}
      initialPrice={params.get('price') || 'all'}
      initialBhk={bhkNumber === 2 || bhkNumber === 3 || bhkNumber === 4 ? bhkNumber : 'all'}
      initialSearch={params.get('q') ?? ''}
      initialSort={params.get('sort') || 'featured'}
      onOpenSiteVisit={openSiteVisit}
      onSelectProperty={inspectProperty}
    />
  );
}
