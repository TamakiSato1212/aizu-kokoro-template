// src/config/site.ts (または /config/site.ts)
export const siteConfig = {
  name: "会津・こころ食堂",
  description: "手作りの温もりを、あなたに。",
  tel: "0242-12-3456",
  telHref: "tel:0242123456",
  address: "福島県会津若松市七日町...",
  businessHours: {
    lunch: "11:00 - 14:30",
    dinner: "17:00 - 21:00",
    closed: "毎週月曜日"
  },
  sns: {
    instagram: "https://www.instagram.com/your_account",
    x: "https://x.com/your_account"
  },
  colors: {
    primary: "orange-600",
    secondary: "orange-50",
  }
} as const; // 内容が変わらないように 'as const' をつけるのがプロの技です