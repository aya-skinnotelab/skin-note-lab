import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'お申し込みありがとうございます | Skin Note Lab',
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <div className="page-wrapper">
      <div className="container">

        <header className="site-header">
          <p className="site-logo">Skin<span className="logo-leaf">✦</span>Note Lab</p>
        </header>

        <main>
          <div className="card success-card">
            <span className="success-icon">🌿</span>
            <h1 className="success-title">お申し込みありがとうございます</h1>
            <div className="divider" />
            <p className="success-message">
              内容を確認後、<strong>24時間以内</strong>に<br />LINEよりご連絡いたします。
            </p>
            <div className="success-note">
              <p>お支払い方法についてもLINEでご案内いたします。</p>
              <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--color-text-light)' }}>
                ※ LINE通知が届かない場合は、メッセージリクエストをご確認ください。
              </p>
            </div>
          </div>

          <div style={{
            marginTop: '1.5rem', padding: '1.5rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--color-beige)', textAlign: 'center',
          }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-mid)', marginBottom: '0.75rem' }}>
              次のステップ
            </p>
            <ol style={{
              listStyle: 'none', fontSize: '0.875rem',
              color: 'var(--color-text-mid)', lineHeight: 2.2,
              textAlign: 'left', maxWidth: '260px', margin: '0 auto',
            }}>
              {['申し込み内容の確認', 'LINEでご連絡', '初回カウンセリング（50分）', '3ヶ月集中コーススタート'].map((step, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{
                    width: '22px', height: '22px', borderRadius: '50%',
                    background: 'var(--color-sage-dark)', color: 'white',
                    fontSize: '0.7rem', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', flexShrink: 0,
                  }}>{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </main>

        <footer className="site-footer">
          <p className="footer-text">© 2024 Skin Note Lab. All rights reserved.</p>
        </footer>

      </div>
    </div>
  );
}
