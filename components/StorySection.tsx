export default function StorySection({ lang }: { lang: string }) {
  const t = {
    ja: {
      title: "会津の胃袋を満たしたい。",
      p1: "「お腹いっぱい、美味しいものを食べてほしい。」\nその一心で、この会津の地に食堂を開いて早20年が経ちました。",
      p2: "地元・会津大学の学生さんが「テスト終わったから食べに来たよ！」と笑ってくれる顔。\n遠方から観光で来られたご夫婦が「ここのカツ丼、本当に美味しいね」と言ってくれる言葉。",
      p3: "そんな皆さまの「美味しい」と「笑顔」が、私たちの原動力です。\n地元の食材を使い、手間暇かけて仕込んだ手作りの温もりを、ぜひ味わいに来てください。",
      sign: "店主・スタッフ一同より"
    },
    en: {
      title: "Satisfying the Appetites of Aizu.",
      p1: "\"We just want you to eat well and leave full.\"\nWith that single thought, 20 years have passed since we opened our diner here in Aizu.",
      p2: "The smiles of Aizu University students coming after their exams.\nThe kind words of tourists saying, \"Your Katsudon is truly delicious.\"",
      p3: "Your smiles and satisfaction are our driving force.\nPlease come and experience the warmth of our handmade dishes, prepared with local ingredients and care.",
      sign: "From the Owner & Staff"
    },
    zh: {
      title: "满足会津的胃。",
      p1: "“只希望您能吃饱、吃好。”\n怀着这样的初衷，我们在会津开这家食堂已经20年了。",
      p2: "会津大学的学生考完试后来吃饭时的笑脸。\n远道而来的游客夸赞“这里的炸猪排盖饭真好吃”的话语。",
      p3: "大家的“美味”和“笑容”就是我们的动力。\n请务必来品尝我们用当地食材、用心制作的手工温暖。",
      sign: "店主及全体员工 敬上"
    }
  }[lang as 'ja'|'en'|'zh'] || { title: "会津の胃袋を満たしたい。", p1: "", p2: "", p3: "", sign: "" };

  return (
    <section className="bg-white p-8 md:p-12 rounded-lg shadow-sm border-t-8 border-orange-400 my-16 relative">
      <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">🥢</div>
      <h2 className="text-2xl md:text-3xl font-bold text-orange-900 mb-6 text-center">{t.title}</h2>
      
      <div className="space-y-4 text-gray-700 leading-loose whitespace-pre-line">
        <p>{t.p1}</p>
        <p>{t.p2}</p>
        <p>{t.p3}</p>
        <p className="text-right font-bold text-orange-900 mt-6 pt-4 border-t border-gray-100">
          {t.sign}
        </p>
      </div>
    </section>
  );
}