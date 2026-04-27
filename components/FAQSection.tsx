'use client';
import { useState } from 'react';

const faqData = [
  {
    question: "駐車場はありますか？",
    answer: "はい、店舗のすぐ裏手に3台分、道路を挟んで向かい側に2台分の専用駐車場がございます。満車の場合はスタッフまでお声がけください。"
  },
  {
    question: "会津大学の学生向けの割引はありますか？",
    answer: "もちろんです！学生証をご提示いただければ、定食メニューを50円引き、またはご飯の特盛りを無料サービスしております。試験期間のスタミナ補給にぜひご利用ください。"
  },
  {
    question: "テイクアウト（持ち帰り）は可能ですか？",
    answer: "一部の麺類を除き、丼ものや定食のおかずはテイクアウト可能です。事前にお電話でご注文いただければ、お時間に合わせてお作りいたします。"
  },
  {
    question: "車椅子やベビーカーでの入店はできますか？",
    answer: "はい、可能です。入り口には簡易スロープを設置しており、店内も通路を広めに確保しております。スタッフがお手伝いいたしますので、安心してお越しください。"
  },
  {
    question: "ベジタリアンやアレルギーへの対応はできますか？",
    answer: "可能な限り対応させていただきます。お出汁の変更や、特定の食材を抜くといった調整が可能ですので、ご注文前にスタッフへお気軽にご相談ください。"
  },
  {
    question: "支払いにクレジットカードや電子マネーは使えますか？",
    answer: "現金のほか、PayPay、各種クレジットカード（Visa/Master/JCB）、交通系ICカード（Suica等）をご利用いただけます。"
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="space-y-6 py-8">
      <h2 className="text-2xl font-bold text-orange-900 border-l-4 border-orange-500 pl-3">
        よくある質問
      </h2>

      <div className="space-y-3">
        {faqData.map((faq, index) => (
          <div 
            key={index} 
            className="border border-orange-100 rounded-xl overflow-hidden bg-white shadow-sm"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-orange-50 transition-colors"
            >
              <span className="font-bold text-gray-800 flex items-center gap-3">
                <span className="text-orange-500 font-serif text-xl">Q.</span>
                {faq.question}
              </span>
              <span className={`text-orange-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>

            {/* アニメーション付きの回答エリア */}
            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-4 bg-orange-50/30 border-t border-orange-50 flex items-start gap-3">
                <span className="text-red-400 font-serif text-xl">A.</span>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}