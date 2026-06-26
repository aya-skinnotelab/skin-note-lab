import { NextRequest, NextResponse } from 'next/server';
import { validateForm, sanitizeText, hasErrors } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { ApplicationFormData, START_TIMING_LABELS } from '@/types';

export async function POST(request: NextRequest) {
  try {
    // レートリミット（スパム対策）
    const clientIp = getClientIp(request);
    const { allowed } = checkRateLimit(clientIp);
    if (!allowed) {
      return NextResponse.json(
        { success: false, message: '送信回数の上限に達しました。1時間後に再度お試しください。' },
        { status: 429 }
      );
    }

    // ボディ取得
    let body: ApplicationFormData;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: 'リクエストの形式が正しくありません。' },
        { status: 400 }
      );
    }

    // サーバーサイドバリデーション
    const errors = validateForm(body);
    if (hasErrors(errors)) {
      return NextResponse.json(
        { success: false, message: '入力内容に誤りがあります。' },
        { status: 400 }
      );
    }

    // サニタイズ
    const sanitizedData = {
      name: sanitizeText(body.name),
      age: body.age,
      phone: body.phone.replace(/\s/g, ''),
      email: body.email ? sanitizeText(body.email) : '',
      lineName: sanitizeText(body.lineName),
      startTiming: START_TIMING_LABELS[body.startTiming] || body.startTiming,
      skinConcern: sanitizeText(body.skinConcern),
      question: body.question ? sanitizeText(body.question) : '',
      submittedAt: new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }),
    };

    // Google Apps Script へ送信
    const gasUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
    if (!gasUrl) {
      console.log('[DEV] GAS URL未設定。受信データ:', JSON.stringify(sanitizedData, null, 2));
      return NextResponse.json({ success: true, message: 'お申し込みを受け付けました。（開発モード）' });
    }

    const gasResponse = await fetch(gasUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sanitizedData),
      signal: AbortSignal.timeout(8000),
    });

    if (!gasResponse.ok) {
      console.error('[ERROR] GAS送信失敗:', gasResponse.status);
      return NextResponse.json(
        { success: false, message: 'システムエラーが発生しました。LINEよりご連絡ください。' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'お申し込みを受け付けました。24時間以内にLINEよりご連絡いたします。',
    });

  } catch (error) {
    console.error('[ERROR]', error);
    return NextResponse.json(
      { success: false, message: 'システムエラーが発生しました。LINEよりご連絡ください。' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Method Not Allowed' }, { status: 405 });
}
