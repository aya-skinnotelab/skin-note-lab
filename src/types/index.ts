export interface ApplicationFormData {
  name: string;
  age: string;
  phone: string;
  email: string;
  lineName: string;
  startTiming: 'asap' | 'within_week' | 'consultation' | '';
  skinConcern: string;
  question: string;
  agreeTerms: boolean;
  agreePrivacy: boolean;
}

export interface FormErrors {
  name?: string;
  age?: string;
  phone?: string;
  email?: string;
  lineName?: string;
  startTiming?: string;
  skinConcern?: string;
  agreeTerms?: string;
  agreePrivacy?: string;
}

export const START_TIMING_LABELS: Record<string, string> = {
  asap: 'できるだけ早く',
  within_week: '1週間以内',
  consultation: '相談したい',
};
