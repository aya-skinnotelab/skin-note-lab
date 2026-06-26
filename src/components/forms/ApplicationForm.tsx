'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { ApplicationFormData, FormErrors } from '@/types';
import { validateForm, hasErrors } from '@/lib/validation';
import { ErrorMessage } from '@/components/ui/ErrorMessage';

const initialFormData: ApplicationFormData = {
  name: '', age: '', phone: '', email: '',
  lineName: '', startTiming: '', skinConcern: '',
  question: '', agreeTerms: false, agreePrivacy: false,
};

export function ApplicationForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<ApplicationFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value, type } = e.target;
      const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
      setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
      if (errors[name as keyof FormErrors]) {
        setErrors(prev => { const next = { ...prev }; delete next[name as keyof FormErrors]; return next; });
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setGeneralError(null);

      const validationErrors = validateForm(formData);
      if (hasErrors(validationErrors)) {
        setErrors(validationErrors);
        const firstErrorKey = Object.keys(validationErrors)[0];
        document.querySelector(`[name="${firstErrorKey}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      setIsSubmitting(true);
      try {
        const response = await fetch('/api/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const result = await response.json();
        if (result.success) {
          setFormData(initialFormData);
          router.push('/success');
        } else {
          setGeneralError(result.message || 'エラーが発生しました。しばらく時間をおいてお試しください。');
        }
      } catch {
        setGeneralError('ネットワークエラーが発生しました。通信環境をご確認の上、再度お試しください。');
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, router]
  );

  return (
    <form onSubmit={handleSubmit} noValidate>

      {generalError && <div className="alert-error" role="alert">{generalError}</div>}

      {/* 基本情報 */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <p className="section-label">基本情報</p>

        <div className="form-group">
          <label className="form-label" htmlFor="name">お名前 <span className="required">*</span></label>
          <input id="name" name="name" type="text" value={formData.name} onChange={handleChange}
            placeholder="山田 花子" className={`form-input${errors.name ? ' error' : ''}`}
            autoComplete="name" maxLength={50} aria-invalid={!!errors.name} />
          <ErrorMessage message={errors.name} />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="age">年齢 <span className="required">*</span></label>
          <input id="age" name="age" type="number" value={formData.age} onChange={handleChange}
            placeholder="30" className={`form-input${errors.age ? ' error' : ''}`}
            min={16} max={99} style={{ maxWidth: '120px' }} aria-invalid={!!errors.age} />
          <ErrorMessage message={errors.age} />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="phone">電話番号 <span className="required">*</span></label>
          <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange}
            placeholder="090-1234-5678" className={`form-input${errors.phone ? ' error' : ''}`}
            autoComplete="tel" maxLength={13} aria-invalid={!!errors.phone} />
          <p className="hint-text">ハイフンあり・なし、どちらでも入力できます</p>
          <ErrorMessage message={errors.phone} />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">メールアドレス <span className="optional">任意</span></label>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange}
            placeholder="example@email.com" className={`form-input${errors.email ? ' error' : ''}`}
            autoComplete="email" maxLength={100} aria-invalid={!!errors.email} />
          <ErrorMessage message={errors.email} />
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label" htmlFor="lineName">LINE表示名 <span className="required">*</span></label>
          <input id="lineName" name="lineName" type="text" value={formData.lineName} onChange={handleChange}
            placeholder="はなこ" className={`form-input${errors.lineName ? ' error' : ''}`}
            maxLength={50} aria-invalid={!!errors.lineName} />
          <p className="hint-text">LINEでご連絡する際に必要です</p>
          <ErrorMessage message={errors.lineName} />
        </div>
      </div>

      {/* ご希望・お悩み */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <p className="section-label">ご希望・お悩み</p>

        <div className="form-group">
          <label className="form-label" htmlFor="startTiming">開始希望時期 <span className="required">*</span></label>
          <div className="select-wrapper">
            <select id="startTiming" name="startTiming" value={formData.startTiming} onChange={handleChange}
              className={`form-select${errors.startTiming ? ' error' : ''}`} aria-invalid={!!errors.startTiming}>
              <option value="" disabled>選択してください</option>
              <option value="asap">できるだけ早く</option>
              <option value="within_week">1週間以内</option>
              <option value="consultation">相談したい</option>
            </select>
          </div>
          <ErrorMessage message={errors.startTiming} />
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label" htmlFor="skinConcern">現在一番気になる肌悩み <span className="required">*</span></label>
          <textarea id="skinConcern" name="skinConcern" value={formData.skinConcern} onChange={handleChange}
            placeholder="乾燥・ニキビ・毛穴・くすみなど、どんなことでもお気軽にお書きください"
            className={`form-textarea${errors.skinConcern ? ' error' : ''}`}
            maxLength={500} rows={4} aria-invalid={!!errors.skinConcern} />
          <p className="hint-text" style={{ textAlign: 'right' }}>{formData.skinConcern.length} / 500文字</p>
          <ErrorMessage message={errors.skinConcern} />
        </div>
      </div>

      {/* ご質問 */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <p className="section-label">ご質問</p>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label" htmlFor="question">ご質問 <span className="optional">任意</span></label>
          <textarea id="question" name="question" value={formData.question} onChange={handleChange}
            placeholder="料金・スケジュール・内容など、なんでもお聞きください"
            className="form-textarea" maxLength={500} rows={3} />
        </div>
      </div>

      {/* 同意事項 */}
      <div className="form-group" style={{ marginBottom: '2rem' }}>
        <div className="checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} />
            <span><a href="/terms" target="_blank" rel="noopener noreferrer" className="link">利用規約</a>に同意します</span>
          </label>
          <ErrorMessage message={errors.agreeTerms} />

          <label className="checkbox-label">
            <input type="checkbox" name="agreePrivacy" checked={formData.agreePrivacy} onChange={handleChange} />
            <span><a href="/privacy" target="_blank" rel="noopener noreferrer" className="link">プライバシーポリシー</a>に同意します</span>
          </label>
          <ErrorMessage message={errors.agreePrivacy} />
        </div>
      </div>

      {/* 送信ボタン */}
      <button type="submit" className="btn-primary" disabled={isSubmitting}>
        {isSubmitting ? (
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <span className="loading-dots"><span /><span /><span /></span>
            送信中...
          </span>
        ) : '申し込み内容を送信する'}
      </button>

      <p className="privacy-note">
        ご入力いただいた個人情報は、サービス提供の目的のみに使用し、<br />
        第三者へ提供することはございません。
      </p>
    </form>
  );
}
