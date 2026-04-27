'use client';
import { siteConfig } from '@/config/site'; // パスが通らない場合は '../config/site'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-orange-100 pt-16 pb-10">
      <div className="max-w-4xl mx-auto px-4 text-center">
        
        {/* SNS誘導 */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-orange-900 mb-4 italic">Follow us on SNS!</h3>
          <a 
            href={siteConfig.sns.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 active:scale-95"
          >
            <span className="text-xl">📸</span>
            Instagramをチェック
          </a>
        </div>

        {/* 店舗情報おさらい：siteConfigから自動取得 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-y border-orange-50 py-10 mb-8">
          <div>
            <h4 className="font-bold text-orange-900 mb-2">{siteConfig.name}</h4>
            <p className="text-xs text-gray-500 leading-relaxed whitespace-pre-wrap">
              {siteConfig.address}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-orange-900 mb-2">営業時間</h4>
            <p className="text-xs text-gray-500">昼：{siteConfig.businessHours.lunch}</p>
            <p className="text-xs text-gray-500">夜：{siteConfig.businessHours.dinner}</p>
            <p className="text-xs text-red-400 mt-1 italic">※{siteConfig.businessHours.closed}</p>
          </div>
          <div>
            <h4 className="font-bold text-orange-900 mb-2">お問い合わせ</h4>
            <p className="text-xs text-gray-500">電話：{siteConfig.tel}</p>
            <p className="text-xs text-gray-500 italic">※当日予約はお電話のみ</p>
          </div>
        </div>

        <div className="mb-6">
          <a href="/privacy" className="text-[10px] text-gray-400 hover:text-orange-600 transition-colors underline underline-offset-4">
            個人情報保護方針
          </a>
        </div>

        <p className="text-[10px] text-gray-400 tracking-widest uppercase">
          © 2026 {siteConfig.name}. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}