'use client';

import { RewardsSection } from '../../src/components/RewardsSection';
import { useSite } from '../../src/site/SiteContext';

export default function RewardsPage() {
  const { openSiteVisit } = useSite();

  return (
    <RewardsSection onOpenSiteVisit={() => openSiteVisit()} />
  );
}
