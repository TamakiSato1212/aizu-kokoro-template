'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PopularRanking({ lang }: { lang: string }) {
  const [zoomImage, setZoomImage] = useState<{url: string, name: string} | null>(null);

  const t = {
    ja: { title: "🏆 当店の人気トップ3", rank1: "名物・会津ソースカツ丼", desc1: "圧倒的1位！創業からの継ぎ足しソース", rank2: "自家製ダレの生姜焼き定食", desc2: "学生に大人気。ご飯が進む最強のおかず", rank3: "昔ながらの醤油ラーメン", desc3: "ホッと落ち着く、鶏ガラベースの優しい味" }
  }['ja'];

  const ranking = [
    { rank: 1, name: t.rank1, desc: t.desc1, icon: '👑', color: 'bg-yellow-100 text-yellow-800 border-yellow-400' },
    { rank: 2, name: t.rank2, desc: t.desc2, icon: '🥈', color: 'bg-gray-100 text-gray-800 border-gray-300' },
    { rank: 3, name: t.rank3, desc: t.desc3, icon: '🥉', color: 'bg-orange-50 text-orange-800 border-orange-300' },
  ];

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-center text-orange-900 mb-6">{t.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ranking.map((item) => (
          <div key={item.rank} className={`border-2 rounded-xl p-4 flex flex-col items-center text-center shadow-sm relative overflow-hidden ${item.color}`}>
            <span className="text-3xl mb-1">{item.icon}</span>
            <span className="text-sm font-bold opacity-80 mb-2">第{item.rank}位</span>
            <h3 className="font-bold text-lg mb-2">{item.name}</h3>
            
            {/* 画像部分：クリックで拡大 */}
            <button 
              onClick={() => setZoomImage({url: `/images/rank-${item.rank}.jpg`, name: item.name})}
              className="group relative w-full h-32 md:h-40 bg-black/10 rounded-lg overflow-hidden mb-2 flex items-center justify-center cursor-zoom-in"
            >
               <span className="text-xs font-bold opacity-50">[画像 {item.rank}]</span>
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 flex items-center justify-center transition-colors">
                 <span className="opacity-0 group-hover:opacity-100 text-white text-[10px] font-bold bg-black/50 px-2 py-1 rounded-full">🔍 拡大</span>
               </div>
            </button>

            <p className="text-xs opacity-90 mt-2">{item.desc}</p>
          </div>
        ))}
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
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-video bg-gray-100 flex items-center justify-center text-gray-400 relative">
                <span className="text-lg font-bold">[ {zoomImage.name} の大きな写真 ]</span>
                <button onClick={() => setZoomImage(null)} className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center">✕</button>
              </div>
              <div className="p-6 bg-white text-center">
                <h3 className="text-xl font-bold text-gray-900">{zoomImage.name}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}