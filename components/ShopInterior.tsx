export default function ShopInterior() {
  const seats = [
    { type: 'カウンター席', count: '5席', desc: 'お一人様でも気兼ねなく。会津大生のランチにも人気です。' },
    { type: 'テーブル席', count: '4名掛け × 4卓', desc: 'ご家族やご友人とゆっくり。広めのテーブルです。' },
    { type: '小上がり（座敷）', count: '6名掛け × 2卓', desc: 'お子様連れでも安心。宴会も承っております。' },
  ];

  return (
    <section className="space-y-6 py-8">
      <h2 className="text-2xl font-bold text-orange-900 border-l-4 border-orange-500 pl-3">
        店内の雰囲気・お席
      </h2>

      {/* 写真ギャラリー風のレイアウト */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative h-64 bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center text-gray-400">
          {/* <Image src="/images/interior-1.jpg" alt="店内の様子" fill className="object-cover" /> */}
          <span className="text-sm font-bold">[店内の全体風景写真]</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative h-30 md:h-full bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center text-gray-400">
             {/* <Image src="/images/interior-2.jpg" alt="カウンター席" fill className="object-cover" /> */}
             <span className="text-xs font-bold">[カウンター写真]</span>
          </div>
          <div className="relative h-30 md:h-full bg-gray-200 rounded-2xl overflow-hidden flex items-center justify-center text-gray-400">
             {/* <Image src="/images/interior-3.jpg" alt="お座敷" fill className="object-cover" /> */}
             <span className="text-xs font-bold">[お座敷の写真]</span>
          </div>
        </div>
      </div>

      {/* 座席情報のリスト */}
      <div className="bg-white rounded-2xl border border-orange-100 shadow-sm divide-y divide-orange-50">
        {seats.map((seat, index) => (
          <div key={index} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="text-lg">🪑</span>
              <span className="font-bold text-gray-800">{seat.type}</span>
              <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full font-bold">
                {seat.count}
              </span>
            </div>
            <p className="text-sm text-gray-600 md:text-right italic">
              {seat.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-500 justify-center pt-2">
        <span>🚭 全席禁煙</span>
        <span>📶 Wi-Fi完備</span>
        <span>👶 ベビーカー入店可</span>
        <span>♿ バリアフリー対応（入り口スロープあり）</span>
      </div>
    </section>
  );
}