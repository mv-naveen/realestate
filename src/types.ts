export interface RewardCategory {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  partnerOffer: string;
  samplePartners: string[];
  iconName: string;
}

export type ActivePage = 'home' | 'rewards' | 'about' | 'contact';
