import { ApplicationFormData, FormErrors } from '@/types';

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/-/g, '').replace(/\s/g, '');
  return /^0[0-9]{9,10}$/.test(cleaned);
}

export function validateEmail(email: string): boolean {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateAge(age: string): boolean {
  const num = parseInt(age, 10);
  return !isNaN(num) && num >= 16 && num <= 99;
}

export function sanitizeText(text: string): string {
  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .trim();
}

export function validateForm(data: ApplicationFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = 'お名前を入力してください';
  } else if (data.name.trim().length < 2) {
    errors.name = 'お名前は2文字以上で入力してください';
  }

  if (!data.age) {
    errors.age = '年齢を入力してください';
  } else if (!validateAge(data.age)) {
    errors.age = '正しい年齢を入力してください（16〜99歳）';
  }

  if (!data.phone.trim()) {
    errors.phone = '電話番号を入力してください';
  } else if (!validatePhone(data.phone)) {
    errors.phone = '正しい電話番号を入力してください（例：090-1234-5678）';
  }

  if (data.email && !validateEmail(data.email)) {
    errors.email = '正しいメールアドレスを入力してください';
  }

  if (!data.lineName.trim()) {
    errors.lineName = 'LINE表示名を入力してください';
  }

  if (!data.startTiming) {
    errors.startTiming = '開始希望時期を選択してください';
  }

  if (!data.skinConcern.trim()) {
    errors.skinConcern = '肌悩みを入力してください';
  } else if (data.skinConcern.trim().length > 500) {
    errors.skinConcern = '500文字以内で入力してください';
  }

  if (!data.agreeTerms) {
    errors.agreeTerms = '利用規約への同意が必要です';
  }

  if (!data.agreePrivacy) {
    errors.agreePrivacy = 'プライバシーポリシーへの同意が必要です';
  }

  return errors;
}

export function hasErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0;
}
