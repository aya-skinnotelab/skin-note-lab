import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Skin Note Lab | 3ヶ月集中 肌改善プログラム',
  description: '肌の土台を整える3ヶ月集中プログラム。Skin Note Labの個別カウンセリングで、あなただけの肌改善プランをご提案します。',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Noto+Sans+JP:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
