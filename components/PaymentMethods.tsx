export default function PaymentMethods({ lang }: { lang: string }) {
  const t = {
    ja: { title: "お支払い方法", cash: "現金", note: "※PayPayも使えます" },
    en: { title: "Payment Methods", cash: "Cash", note: "*PayPay available" },
    zh: { title: "支付方式", cash: "现金", note: "※可以使用PayPay" }
  }[lang as 'ja'|'en'|'zh'] || { title: "お支払い方法", cash: "現金", note: "" };

  return (
    <section className="bg-white border border-orange-100 rounded-lg p-3 flex items-center justify-between shadow-sm">
      <span className="text-sm font-bold text-orange-800">{t.title}</span>
      <div className="flex gap-4 items-center">
        <div className="flex flex-col items-center">
          <span className="text-xl">💴</span>
          <span className="text-[10px]">{t.cash}</span>
        </div>
        <div className="flex flex-col items-center opacity-80">
          <span className="text-xl">📱</span>
          <span className="text-[10px]">PayPay</span>
        </div>
      </div>
    </section>
  );
}