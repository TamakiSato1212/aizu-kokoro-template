'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '@/config/site'; // パスを確認してください

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    date: '', time: '', name: '', tel: '', people: '2名様', note: ''
  });

  // バリデーション：ここではあえて店舗ごとに変わる可能性のある数値（1100など）は直接書いていますが、
  // 厳密にやるならsiteConfigに開始/終了時刻を数値で持たせると完璧です。
  const checkAvailability = (dateStr: string, timeStr: string) => {
    if (!dateStr || !timeStr) return null;
    const date = new Date(dateStr);
    
    // 定休日はsiteConfigを見て手動で合わせるか、closedの文字列から判定するロジックが必要です
    if (date.getDay() === 1) return `${siteConfig.businessHours.closed}のため、別の日付をご選択ください。`;

    const [hours, minutes] = timeStr.split(':').map(Number);
    const timeNum = hours * 100 + minutes;
    const isLunch = timeNum >= 1100 && timeNum <= 1400;
    const isDinner = timeNum >= 1700 && timeNum <= 2030;

    if (!isLunch && !isDinner) return "営業時間外です。";
    return null;
  };

  useEffect(() => {
    setError(checkAvailability(formData.date, formData.time));
  }, [formData.date, formData.time]);

  const formatPhoneNumber = (input: string) => {
    const value = input.replace(/\D/g, '');
    if (value.length <= 3) return value;
    if (value.length <= 7) return value.replace(/^(\d{3})(\d+)/, '$1-$2');
    return value.replace(/^(\d{3})(\d{4})(\d{0,4}).*/, '$1-$2-$3');
  };

  return (
    <section className="bg-orange-50 rounded-3xl border-2 border-orange-200 shadow-inner overflow-hidden">
      <div className="bg-white border-b-2 border-orange-100 p-6">
        <div className="max-w-md mx-auto space-y-4 text-center">
          <h2 className="text-xl font-bold text-orange-900">ご予約・お問い合わせ</h2>
          <div className="bg-orange-600 text-white rounded-2xl p-4 shadow-md">
            <p className="text-xs font-bold mb-1 opacity-90">当日のご予約はお電話で！</p>
            <a href={siteConfig.telHref} className="text-2xl font-black tracking-widest flex items-center justify-center gap-2">
              <span>📞</span> {siteConfig.tel}
            </a>
          </div>
          <div className="flex justify-center gap-4 text-[11px] font-bold">
            <span className="text-gray-600 underline decoration-orange-300">昼：{siteConfig.businessHours.lunch}</span>
            <span className="text-gray-600 underline decoration-orange-300">夜：{siteConfig.businessHours.dinner}</span>
            <span className="text-red-500">{siteConfig.businessHours.closed}</span>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-10 pt-8">
        {/* ...（以下、フォームの入力欄は前回と同じため省略しますが、中身は維持してください）... */}
        <AnimatePresence mode="wait">
          {submitted ? (
            <div className="text-center font-bold text-orange-600">送信完了！</div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="date" value={formData.date} onChange={(e)=>setFormData({...formData, date:e.target.value})} className="w-full p-3 rounded-xl border" />
                <input type="time" step="300" value={formData.time} onChange={(e)=>setFormData({...formData, time:e.target.value})} className="w-full p-3 rounded-xl border" />
              </div>
              <input type="text" placeholder="お名前" className="w-full p-3 rounded-xl border" />
              <input type="tel" value={formData.tel} onChange={(e)=>setFormData({...formData, tel:formatPhoneNumber(e.target.value)})} placeholder="電話番号" className="w-full p-3 rounded-xl border" />
              <button type="submit" disabled={!!error} className="w-full bg-orange-600 text-white p-4 rounded-xl font-bold">予約リクエストを送る</button>
            </form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}