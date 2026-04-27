export default function ActionButtons({ lang }: { lang: string }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6">
      <a href="https://www.google.com/maps" target="_blank" className="bg-blue-600 text-white text-center py-4 rounded-xl font-bold shadow-md">
        📍 現在地からのナビ
      </a>
      <a href="https://www.google.com/maps" target="_blank" className="bg-green-600 text-white text-center py-4 rounded-xl font-bold shadow-md">
        ⭐ Googleマップに保存
      </a>
      <a href="tel:000-0000-0000" className="bg-orange-500 text-white text-center py-4 rounded-xl font-bold shadow-md">
        📞 電話で問い合わせ
      </a>
    </div>
  );
}