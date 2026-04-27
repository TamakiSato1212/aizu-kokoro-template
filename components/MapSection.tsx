export default function MapSection() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold text-orange-900 border-l-4 border-orange-500 pl-3">
        お店の場所
      </h2>
      <div className="w-full h-64 rounded-xl overflow-hidden shadow-inner border border-gray-200">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3164.2494!2d139.9296!3d37.5069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5f8a00160a0a0a0a%3A0x0!2z5Lya5rSl6Iul5p2-6aeF!5e0!3m2!1sja!2sjp!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
        ></iframe>
      </div>
      <p className="text-sm text-gray-600">会津若松駅から徒歩5分（駐車場3台あり）</p>
    </section>
  );
}