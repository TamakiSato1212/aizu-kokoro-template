'use client';

export default function NavBar() {
  const navItems = [
    { name: 'お知らせ', href: '#news' },
    { name: '日替わり', href: '#daily' },
    { name: 'お品書き', href: '#menu' },
    { name: 'ご予約', href: '#reservation' },
    { name: '想い', href: '#story' },
    { name: '店内', href: '#interior' },
    { name: 'FAQ', href: '#faq' },
    { name: 'アクセス', href: '#map' },
  ];

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-orange-100 shadow-sm overflow-x-auto">
      <ul className="flex items-center justify-start md:justify-center gap-6 px-4 py-3 whitespace-nowrap min-w-max">
        {navItems.map((item) => (
          <li key={item.name}>
            <a 
              href={item.href} 
              className="text-sm font-bold text-orange-800 hover:text-orange-600 transition-colors border-b-2 border-transparent hover:border-orange-500 pb-1"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}