export interface SlideData {
  id: number;
  heading: string;
  subtitle: string;
  extraContent?: any;
}

export type BackgroundStyleType = 'stars' | 'confetti' | 'pulses' | 'cinema' | 'hearts' | 'romantic-explosion';

export interface AdoreItem {
  id: number;
  title: string;
  icon: string;
  description: string;
  detail: string;
  color: string;
  emoji: string;
}
