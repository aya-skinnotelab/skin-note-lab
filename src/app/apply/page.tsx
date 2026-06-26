import type { Metadata } from 'next';
import { ApplicationForm } from '@/components/forms/ApplicationForm';

export const metadata: Metadata = {
  title: 'お申し込み | Skin Note Lab',
  robots: { index: false, follow: false },
};

export default function ApplyPage() {
  return (
    <div className="page-wrapper">
      <div className="container">

        <header className="site-header">
          <p className="site-logo">Skin<span className="logo-leaf">✦</span>Note Lab</p>
        </header>

        <section className="page-hero">
          <span className="hero-eyebrow">3ヶ月集中プログラム</span>
          <h1 className="hero-title">肌改善プログラム<br />お申し込み</h1>
          <div className="divider" />
          <p className="hero-tagline">「ここから3ヶ月、一緒に肌の土台を整えていきましょう。」</p>
        </section>

        {/* 料金バッジ */}
        <div style={{
          background: 'linear-gradient(135deg, var(--color-sage-light), var(--color-ocean))',
          borderRadius: 'var(--radius-xl)',
          padding: '1.25rem 1.5rem',
          marginBottom: '2rem',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: 'white', marginBottom: '0.25rem' }}>
            3ヶ月集中コース
          </p>
          <p style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', color: 'white', fontWeight: 300 }}>
            ¥45,000
          </p>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', marginTop: '0.25rem' }}>
            初回カウンセリング（50分・¥3,000）別途
          </p>
        </div>

        <main>
          <ApplicationForm />
        </main>

        <footer className="site-footer">
          <p className="footer-text">© 2024 Skin Note Lab. All rights reserved.</p>
        </footer>

      </div>
    </div>
  );
}
