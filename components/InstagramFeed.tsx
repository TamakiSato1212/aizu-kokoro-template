export default function InstagramFeed() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-orange-900 border-l-4 border-orange-500 pl-3">
        お店の日常（Instagram）
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-square bg-orange-100 rounded-lg flex items-center justify-center text-orange-300">
            Instagram画像
          </div>
        ))}
      </div>
      <p className="text-center text-sm text-blue-500 underline cursor-pointer">
        もっと見る
      </p>
    </section>
  );
}