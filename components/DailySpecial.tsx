'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DailySpecial({ lang }: { lang: string }) {
  const [isZoomed, setIsZoomed] = useState(false);

  const special = {
    name: "会津産アスパラと豚肉の味噌炒め定食",
    price: "¥980",
    desc: "今が旬！地元会津で採れたてのアスパラガスを、自家製味噌で香ばしく炒めました。シャキシャキの食感をお楽しみください。",
    img: "/images/daily-special.jpg"
  };

  return (
    <section className="mb-12">
      <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 bg-orange-500 text-white px-6 py-2 rounded-bl-3xl font-bold text-sm tracking-widest shadow-sm">
          TODAY'S SPECIAL
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 items-center mt-4">
          {/* 画像部分：クリックで拡大 */}
          <button 
            onClick={() => setIsZoomed(true)}
            className="group relative w-full md:w-64 h-48 bg-gray-200 rounded-2xl overflow-hidden flex-shrink-0 flex items-center justify-center text-gray-400 cursor-zoom-in"
          >
            <span className="text-xs font-bold">[ 本日の日替わり写真 ]</span>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 flex items-center justify-center transition-colors">
              <span className="opacity-0 group-hover:opacity-100 text-white text-xs font-bold bg-black/50 px-3 py-1 rounded-full">🔍 拡大</span>
            </div>
          </button>

          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-orange-950 mb-2">{special.name}</h2>
              <p className="text-2xl font-bold text-orange-600 font-mono">{special.price}</p>
            </div>
            <p className="text-gray-700 leading-relaxed italic border-l-4 border-orange-200 pl-4">
              "{special.desc}"
            </p>
          </div>
        </div>
      </div>

      {/* 拡大画像モーダル */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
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
                <span className="text-lg font-bold">[ {special.name} の大きな写真 ]</span>
                <button onClick={() => setIsZoomed(false)} className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center">✕</button>
              </div>
              <div className="p-6 bg-white text-center">
                <h3 className="text-xl font-bold text-gray-900">{special.name}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}