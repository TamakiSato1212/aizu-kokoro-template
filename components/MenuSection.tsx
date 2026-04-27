'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = {
  teishoku: [
    { id: 't1', name: '生姜焼き定食', price: '¥1,100', img: '/images/shogayaki.jpg', desc: '自家製生姜ダレが自慢。ご飯が止まりません！', ing: '国産豚、高知県産生姜', allergy: '豚肉、小麦、大豆' },
    { id: 't2', name: '鶏の唐揚げ定食', price: '¥950', img: '/images/karaage.jpg', desc: '秘伝の醤油ダレに一晩漬け込んだジューシーな唐揚げ。', ing: '若鶏もも肉、自家製ダレ', allergy: '鶏肉、小麦、卵' },
    { id: 't3', name: '手ごねハンバーグ定食', price: '¥1,200', img: '/images/hamburg.jpg', desc: 'お箸を入れた瞬間、肉汁が溢れ出します。', ing: '合い挽き肉、玉ねぎ', allergy: '牛肉、豚肉、卵、乳' },
    { id: 't4', name: 'サバの味噌煮定食', price: '¥900', img: '/images/saba.jpg', desc: '骨まで柔らか。ご飯に合う甘めの味噌味です。', ing: 'サバ、信州味噌', allergy: 'サバ、大豆' },
    { id: 't5', name: 'アジフライ定食', price: '¥950', img: '/images/ajifry.jpg', desc: '肉厚のアジをサクサクの衣で包みました。', ing: 'アジ、パン粉', allergy: '魚、小麦、卵' },
    { id: 't6', name: '肉野菜炒め定食', price: '¥850', img: '/images/yasai.jpg', desc: 'シャキシャキの野菜がたっぷり。ヘルシーで満足！', ing: '豚肉、キャベツ、もやし', allergy: '豚肉、大豆' },
    { id: 't7', name: 'とんかつ定食', price: '¥1,300', img: '/images/tonkatsu.jpg', desc: '厳選された豚ロースを贅沢に使用。ボリューム満点。', ing: '豚ロース、パン粉', allergy: '豚肉、小麦、卵' },
    { id: 't8', name: 'チキン南蛮定食', price: '¥1,050', img: '/images/nanban.jpg', desc: 'たっぷりの自家製タルタルソースが絶品。', ing: '鶏肉、卵、甘酢', allergy: '鶏肉、卵、乳、小麦' },
    { id: 't9', name: 'ニラレバ炒め定食', price: '¥900', img: '/images/nirareba.jpg', desc: 'スタミナをつけたい時はこれ。臭みのないレバーです。', ing: '豚レバー、ニラ、もやし', allergy: '豚肉、大豆' },
    { id: 't10', name: '豚の角煮定食', price: '¥1,400', img: '/images/kakuni.jpg', desc: '三日間かけてじっくり煮込んだ、とろける美味しさ。', ing: '豚バラ肉、生姜', allergy: '豚肉、大豆、小麦' },
  ],
  don: [
    { id: 'd1', name: '会津ソースカツ丼', price: '¥950', img: '/images/sauce-katsu.jpg', desc: '会津のソウルフード。甘辛いソースが決め手です。', ing: '豚ロース、会津米', allergy: '豚肉、小麦、卵' },
    { id: 'd2', name: '卵とじカツ丼', price: '¥950', img: '/images/katsudon.jpg', desc: '出汁をたっぷり含んだふわふわの卵が最高です。', ing: '豚肉、卵、出汁', allergy: '豚肉、卵、小麦' },
    { id: 'd3', name: 'ふわとろ親子丼', price: '¥850', img: '/images/oyakodon.jpg', desc: '鶏の旨味と濃厚な卵が絶妙に絡み合います。', ing: '鶏肉、卵', allergy: '鶏肉、卵、小麦' },
    { id: 'd4', name: '特製 牛丼', price: '¥800', img: '/images/gyudon.jpg', desc: 'じっくり煮込んだ牛肉と玉ねぎの甘みが特徴。', ing: '牛肉、玉ねぎ', allergy: '牛肉、小麦、大豆' },
    { id: 'd5', name: '豚丼', price: '¥850', img: '/images/butadon.jpg', desc: '香ばしく焼き上げた豚肉を特製のタレで。', ing: '豚肉、特製タレ', allergy: '豚肉、大豆、小麦' },
    { id: 'd6', name: '海鮮丼', price: '¥1,500', img: '/images/kaisendon.jpg', desc: '市場直送！旬の魚を贅沢に盛り付けました。', ing: '季節の魚介', allergy: '魚、エビ、カニ' },
    { id: 'd7', name: '天丼', price: '¥1,100', img: '/images/tendon.jpg', desc: '海老2本と季節の野菜。揚げたてサクサクを。', ing: '海老、季節の野菜', allergy: 'エビ、小麦、卵' },
    { id: 'd8', name: '麻婆丼', price: '¥800', img: '/images/mapodon.jpg', desc: '山椒の効いた本格的な辛さがクセになります。', ing: '豆腐、ひき肉', allergy: '豚肉、大豆、小麦' },
    { id: 'd9', name: 'ネギトロ丼', price: '¥900', img: '/images/negitoro.jpg', desc: 'とろけるマグロとネギの相性が抜群です。', ing: 'マグロ、温玉', allergy: '魚、卵' },
    { id: 'd10', name: '中華丼', price: '¥850', img: '/images/chukadon.jpg', desc: '海鮮と野菜の旨味がたっぷり詰まったあんかけ。', ing: '豚肉、海老、野菜', allergy: '豚肉、エビ、小麦' },
  ],
  noodle: [
    { id: 'n1', name: '昔ながらの醤油ラーメン', price: '¥750', img: '/images/ramen-shoyu.jpg', desc: '鶏ガラベースの透き通った優しいスープ。', ing: '自家製麺、鶏ガラスープ', allergy: '小麦、大豆、鶏肉' },
    { id: 'n2', name: '会津味噌ラーメン', price: '¥850', img: '/images/ramen-miso.jpg', desc: 'コクのある地元味噌と野菜の甘み。', ing: '太麺、味噌', allergy: '小麦、大豆、豚肉' },
    { id: 'n3', name: '塩ラーメン', price: '¥750', img: '/images/ramen-shio.jpg', desc: 'あっさりした中に海の幸の旨味。', ing: '細麺、塩スープ', allergy: '小麦、魚介' },
    { id: 'n4', name: '自家製チャーシューメン', price: '¥1,050', img: '/images/ramen-char.jpg', desc: '口の中でとろけるチャーシューを贅沢に。', ing: '豚バラ肉、麺', allergy: '小麦、大豆、豚肉' },
    { id: 'n5', name: '野菜たっぷりタンメン', price: '¥850', img: '/images/tanmen.jpg', desc: '一日に必要な野菜をこれ一杯で。', ing: '季節の野菜、麺', allergy: '小麦、豚肉' },
    { id: 'n6', name: 'カレーうどん', price: '¥800', img: '/images/curry-udon.jpg', desc: '出汁が効いた蕎麦屋風の和風カレーうどん。', ing: 'うどん、特製カレー', allergy: '小麦、乳、牛肉' },
    { id: 'n7', name: '肉うどん', price: '¥800', img: '/images/niku-udon.jpg', desc: '甘辛く煮た牛肉と出汁が絶妙。', ing: 'うどん、牛肉', allergy: '小麦、牛肉、大豆' },
    { id: 'n8', name: 'ざるそば', price: '¥700', img: '/images/soba.jpg', desc: '喉越しの良い二八蕎麦。薬味でさっぱりと。', ing: 'そば粉、小麦粉', allergy: 'そば、小麦' },
    { id: 'n9', name: 'ソース焼きそば', price: '¥750', img: '/images/yakisoba.jpg', desc: '屋台を思い出す、香ばしいソースの香り。', ing: '蒸し麺、キャベツ', allergy: '小麦、豚肉' },
    { id: 'n10', name: '冷やし中華', price: '¥900', img: '/images/hiyashi.jpg', desc: '彩り豊かな具材と酸味の効いたタレ。', ing: '卵、ハム、胡瓜', allergy: '小麦、卵、豚肉' },
  ]
};

export default function MenuSection({ lang }: { lang: string }) {
  const [category, setCategory] = useState<'teishoku' | 'don' | 'noodle'>('teishoku');
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [zoomImage, setZoomImage] = useState<{url: string, name: string} | null>(null);

  const currentData = menuData[category];
  const leftItems = currentData.filter((_, i) => i % 2 === 0);
  const rightItems = currentData.filter((_, i) => i % 2 !== 0);

  const MenuItem = ({ item }: { item: any }) => (
    <div className="bg-white rounded-xl shadow-sm border border-orange-50 overflow-hidden mb-4 h-fit">
      <button 
        onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
        className="w-full p-4 flex justify-between items-center hover:bg-orange-50/50 transition-colors text-left"
      >
        <span className="font-bold text-lg text-gray-800">{item.name}</span>
        <div className="flex items-center gap-4">
          <span className="text-orange-600 font-bold">{item.price}</span>
          <span className={`text-orange-300 transition-transform duration-300 ${selectedItem === item.id ? 'rotate-180' : ''}`}>▼</span>
        </div>
      </button>
      
      <AnimatePresence>
        {selectedItem === item.id && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden bg-orange-50/30 border-t border-dashed border-orange-200"
          >
            <div className="p-4 space-y-4">
              {/* 画像：クリックで拡大 */}
              <button 
                onClick={() => setZoomImage({url: item.img, name: item.name})}
                className="group relative w-full h-48 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-gray-400 hover:opacity-90 transition-opacity cursor-zoom-in"
              >
                <span className="text-xs font-bold">[ {item.name} の写真 ]</span>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 flex items-center justify-center transition-colors">
                  <span className="opacity-0 group-hover:opacity-100 text-white text-sm font-bold bg-black/50 px-3 py-1 rounded-full">🔍 拡大する</span>
                </div>
              </button>
              
              <div className="space-y-3">
                <p className="text-sm text-gray-700 leading-relaxed">{item.desc}</p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-white/60 p-2 rounded-lg">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Ingredients</p>
                    <p className="text-xs text-gray-600">{item.ing}</p>
                  </div>
                  <div className="bg-red-50/60 p-2 rounded-lg">
                    <p className="text-[10px] font-bold text-red-400 uppercase">Allergy</p>
                    <p className="text-xs text-red-600">{item.allergy}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold text-center border-b-2 border-orange-200 pb-2 text-orange-900">お品書き</h2>
      
      {/* カテゴリ選択 */}
      <div className="flex justify-center gap-2 overflow-x-auto pb-2 px-2">
        {['teishoku', 'don', 'noodle'].map((cat) => (
          <button
            key={cat}
            onClick={() => { setCategory(cat as any); setSelectedItem(null); }}
            className={`px-6 py-2 rounded-full font-bold transition-all whitespace-nowrap ${
              category === cat ? 'bg-orange-500 text-white shadow-md' : 'bg-orange-100 text-orange-800 hover:bg-orange-200'
            }`}
          >
            {cat === 'teishoku' ? '🍚 定食' : cat === 'don' ? '🥢 丼もの' : '🍜 麺類'}
          </button>
        ))}
      </div>

      <div className="flex flex-col md:flex-row gap-0 md:gap-4 items-start">
        <div className="flex-1 w-full">{leftItems.map(item => <MenuItem key={item.id} item={item} />)}</div>
        <div className="flex-1 w-full">{rightItems.map(item => <MenuItem key={item.id} item={item} />)}</div>
      </div>

      {/* 拡大画像モーダル */}
      <AnimatePresence>
        {zoomImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomImage(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()} // 画像クリックで閉じないように
            >
              <div className="aspect-video bg-gray-100 flex items-center justify-center text-gray-400 relative">
                <span className="text-lg font-bold">[ {zoomImage.name} の大きな写真 ]</span>
                {/* 閉じるボタン */}
                <button 
                  onClick={() => setZoomImage(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 bg-white flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-900">{zoomImage.name}</h3>
                <button 
                  onClick={() => setZoomImage(null)}
                  className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold hover:bg-orange-600 transition-colors"
                >
                  閉じる
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}