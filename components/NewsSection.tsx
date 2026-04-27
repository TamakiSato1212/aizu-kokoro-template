'use client';

// 仮のお知らせデータ（本来はここを更新するだけでHPが変わります）
const newsData = [
  { id: 1, date: '2024.03.20', tag: '臨時休業', text: '法事のため、来週の月曜日はお休みをいただきます。', color: 'bg-red-100 text-red-700' },
  { id: 2, date: '2024.03.18', tag: '季節限定', text: '春の山菜天ぷらが始まりました！会津の春の味をどうぞ。', color: 'bg-green-100 text-green-700' },
  { id: 3, date: '2024.03.15', tag: 'イベント', text: '今週末は会津大学の学生さんは学生証提示で50円引きです！', color: 'bg-blue-100 text-blue-700' },
  { id: 4, date: '2024.03.10', tag: 'お知らせ', text: 'PayPay決済が利用できるようになりました。', color: 'bg-orange-100 text-orange-700' },
  { id: 5, date: '2024.03.01', tag: '店主より', text: 'おかげさまで創業20周年を迎えました。感謝の気持ちを込めて小鉢を一品サービス中！', color: 'bg-yellow-100 text-yellow-700' },
];

export default function NewsSection() {
  return (
    <section className="bg-white border-2 border-orange-200 rounded-2xl overflow-hidden shadow-sm">
      {/* 見出し */}
      <div className="bg-orange-100 px-6 py-3 border-b-2 border-orange-200 flex items-center gap-2">
        <span className="text-xl">📢</span>
        <h2 className="font-bold text-orange-900">店主からのお知らせ</h2>
      </div>

      {/* スクロールエリア */}
      <div className="max-h-[250px] overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-orange-200">
        {newsData.map((item) => (
          <div key={item.id} className="flex flex-col md:flex-row md:items-center gap-2 pb-3 border-b border-orange-50 last:border-0">
            <div className="flex items-center gap-3 min-w-[180px]">
              <span className="text-sm text-gray-500 font-mono">{item.date}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${item.color}`}>
                {item.tag}
              </span>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
      
      <div className="bg-orange-50 p-2 text-center">
        <p className="text-[10px] text-orange-400">↑ 上下にスクロールしてお読みください</p>
      </div>
    </section>
  );
}