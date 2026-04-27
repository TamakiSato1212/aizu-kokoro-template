import PaymentMethods from '@/components/PaymentMethods';
import NewsSection from '@/components/NewsSection';
import DailySpecial from '@/components/DailySpecial';
import PopularRanking from '@/components/PopularRanking';
import MenuSection from '@/components/MenuSection';
import ReservationForm from '@/components/ReservationForm';
import StorySection from '@/components/StorySection';
import ShopInterior from '@/components/ShopInterior';
import FAQSection from '@/components/FAQSection';
import MapSection from '@/components/MapSection';
import ScrollReveal from '@/components/ScrollReveal';
import NavBar from '@/components/NavBar';
import BackToTop from '@/components/BackToTop';
import Footer from '@/components/Footer'; // ← 追加

export default function Home() {
  const lang = 'ja'; 

  return (
    <main className="min-h-screen bg-[#FFFDF7] text-gray-800 font-sans pb-0 scroll-smooth relative">
      <header className="relative w-full h-[40vh] bg-orange-200 flex flex-col items-center justify-center shadow-md">
        <h1 className="text-4xl md:text-6xl font-bold text-orange-900 text-center px-4 drop-shadow-md">
          会津・こころ食堂
        </h1>
        <p className="mt-4 text-orange-800 font-semibold tracking-widest">手作りの温もりを、あなたに。</p>
      </header>

      <NavBar />

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-16">
        <ScrollReveal><PaymentMethods lang={lang} /></ScrollReveal>
        
        <div className="space-y-12">
          <div id="news" className="scroll-mt-32"><ScrollReveal><NewsSection /></ScrollReveal></div>
          <div id="daily" className="scroll-mt-32"><ScrollReveal><DailySpecial lang={lang} /></ScrollReveal></div>
          <div id="ranking" className="scroll-mt-32"><ScrollReveal><PopularRanking lang={lang} /></ScrollReveal></div>
        </div>

        <div id="menu" className="scroll-mt-32"><ScrollReveal><MenuSection lang={lang} /></ScrollReveal></div>
        <div id="reservation" className="scroll-mt-32"><ScrollReveal><ReservationForm /></ScrollReveal></div>
        <div id="story" className="scroll-mt-32"><ScrollReveal><StorySection lang={lang} /></ScrollReveal></div>
        <div id="interior" className="scroll-mt-32"><ScrollReveal><ShopInterior /></ScrollReveal></div>
        <div id="faq" className="scroll-mt-32"><ScrollReveal><FAQSection /></ScrollReveal></div>
        <div id="map" className="scroll-mt-32"><ScrollReveal><MapSection /></ScrollReveal></div>
      </div>

      {/* 以前のシンプルな footer を削除し、リッチな Footer に変更 */}
      <Footer />

      <BackToTop />
    </main>
  );
}