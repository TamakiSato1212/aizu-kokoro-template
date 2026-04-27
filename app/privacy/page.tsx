'use client';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#FFFDF7] text-gray-800 font-sans">
      <NavBar />
      
      <div className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-3xl font-bold text-orange-900 mb-10 border-b-2 border-orange-200 pb-4">
          個人情報保護方針
        </h1>

        <section className="space-y-8 text-sm leading-relaxed text-gray-700">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">1. 個人情報の取得について</h2>
            <p>当方（会津・こころ食堂）は、予約フォームおよびお問い合わせを通じて、適正にお客様の個人情報（氏名、電話番号、メールアドレス等）を取得いたします。</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">2. 利用目的について</h2>
            <p>取得した個人情報は、以下の目的の範囲内でのみ利用し、お客様の同意なく目的外の利用を行うことはありません。</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>ご予約の確認およびお席の確保のため</li>
              <li>急な営業時間変更や欠品等の緊急連絡のため</li>
              <li>サービス向上のための統計的な分析のため</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">3. 第三者への提供について</h2>
            <p>当方は、法令に基づく場合を除き、取得した個人情報をお客様の同意を得ることなく第三者に提供することはありません。</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">4. 安全管理措置</h2>
            <p>お預かりした個人情報は、不正アクセス、紛失、改ざんおよび漏えい等を防止するため、適切なセキュリティ対策を講じて厳重に管理いたします。</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">5. お問い合わせ先</h2>
            <p>個人情報の取り扱いに関するお問い合わせは、以下の窓口までご連絡ください。</p>
            <div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-100">
              <p className="font-bold">会津・こころ食堂</p>
              <p>責任者：XXX</p>
              <p>電話：0123-45-6789</p>
            </div>
          </div>
        </section>

        <div className="mt-12 text-center">
          <a href="/" className="text-orange-600 font-bold hover:underline">← トップページへ戻る</a>
        </div>
      </div>

      <Footer />
    </main>
  );
}