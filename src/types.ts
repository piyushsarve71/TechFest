export interface Testimonial {
  id: string;
  name: string;
  role: string;
  college: string;
  quote: string;
  rating: number;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface RewardCard {
  tier: string;
  badgeTitle: string;
  perks: string[];
  colorStyle: 'bronze' | 'silver' | 'gold' | 'elite';
  pointsRequired: string;
  badgeCode: string;
}

export interface RoadmapStep {
  id: number;
  title: string;
  timelineLabel: string;
  description: string;
  iconName: string;
  subTasks: string[];
}

export interface DashboardStat {
  label: string;
  value: number;
  suffix: string;
  description: string;
  iconName: string;
}
