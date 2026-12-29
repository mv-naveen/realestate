export interface RoadmapStep {
  stepNumber: string;
  title: string;
  tagline: string;
  description: string;
  actionText: string;
  iconName: string;
}

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    stepNumber: '01',
    title: 'Choose Your Preferred Location',
    tagline: 'FIND IT',
    description: 'Tell us your preferred city, area, and budget. Our advisory desk will guide the next conversation.',
    actionText: 'Enquire Now',
    iconName: 'MapPin'
  },
  {
    stepNumber: '02',
    title: 'Add Your Favourite Properties',
    tagline: 'SAVE IT',
    description: 'Share the kind of home or land you want. We help you understand the options that fit your requirement.',
    actionText: 'Talk to an Advisor',
    iconName: 'Heart'
  },
  {
    stepNumber: '03',
    title: 'Shortlist the Right Property',
    tagline: 'SHORTLIST IT',
    description: 'Review the shortlisted options with our team, check the key details, and choose what matches your family budget.',
    actionText: 'Enquire Now',
    iconName: 'CheckSquare'
  },
  {
    stepNumber: '04',
    title: 'Book a Site Visit',
    tagline: 'VISIT IT',
    description: 'Schedule an on-ground site visit with a dedicated TERVOONE property advisor. Experience the neighborhood firsthand with zero pushy sales calls.',
    actionText: 'Enquire',
    iconName: 'Calendar'
  },
  {
    stepNumber: '05',
    title: 'Finalise Your Property',
    tagline: 'EVALUATE IT',
    description: 'Evaluate builder financing, clarify legal documentation doubts with our in-house experts, review cashback eligibility, and make a confident decision.',
    actionText: 'Review Transparency Kit',
    iconName: 'FileCheck'
  },
  {
    stepNumber: '06',
    title: 'Buy Your Property',
    tagline: 'OWN IT',
    description: 'Complete the purchase process directly with the promoter — and instantly unlock up to ₹1,00,000 cashback and entries into the 1,000-sale mega car/plot prize draw.',
    actionText: 'Unlock Community Perks',
    iconName: 'Key'
  }
];
