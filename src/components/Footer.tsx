export default function Footer() {
  const cols = [
    {
      title: 'Get to Know Us',
      links: ['Careers', 'Blog', 'About Amazon', 'Investor Relations', 'Amazon Devices', 'Amazon Science'],
    },
    {
      title: 'Make Money with Us',
      links: [
        'Sell products on Amazon',
        'Sell on Amazon Business',
        'Sell apps on AWS',
        'Become an Affiliate',
        'Advertise Your Products',
        'Self-Publish with Us',
        'Host an Amazon Hub',
        '› See More Make Money with Us',
      ],
    },
    {
      title: 'Amazon Payment Products',
      links: [
        'Amazon Business Card',
        'Shop with Points',
        'Reload Your Balance',
        'Amazon Currency Converter',
      ],
    },
    {
      title: 'Let Us Help You',
      links: [
        'Amazon and COVID-19',
        'Your Account',
        'Your Orders',
        'Shipping Rates & Policies',
        'Amazon Prime',
        'Returns & Replacements',
        'Manage Your Content and Devices',
        'Recalls and Product Safety Alerts',
        'Help',
      ],
    },
  ];

  return (
    <footer>
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-[#37475a] hover:bg-[#485769] text-white text-sm py-3 text-center transition-colors"
      >
        Back to top
      </button>

      {/* Main links */}
      <div className="bg-[#232f3e] text-gray-300 py-10 px-4">
        <div className="max-w-[1100px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-3">{col.title}</h4>
              <ul className="space-y-1.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <button className="text-gray-300 text-xs hover:text-white transition-colors text-left leading-snug">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="bg-[#232f3e]">
        <div className="max-w-[1100px] mx-auto border-t border-[#3a4553]" />
      </div>

      {/* Logo + locale row */}
      <div className="bg-[#232f3e] py-5 px-4">
        <div className="max-w-[1100px] mx-auto flex flex-col items-center gap-4">
          <div className="flex items-center gap-6">
            {/* Logo */}
            <div className="flex flex-col items-center">
              <span className="text-white font-black text-xl tracking-tight" style={{ fontFamily: 'Arial Black, Arial, sans-serif' }}>
                amazon
              </span>
              <svg width="40" height="7" viewBox="0 0 40 7" fill="none">
                <path d="M2 3 Q20 8 38 3" stroke="#FF9900" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <path d="M33 1 L38 3 L34 6" stroke="#FF9900" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Locale buttons */}
            <button className="border border-gray-500 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1 hover:bg-[#37475a] transition-colors">
              <span>🌐</span>
              <span>English</span>
            </button>
            <button className="border border-gray-500 text-white text-xs px-3 py-1.5 rounded flex items-center gap-1 hover:bg-[#37475a] transition-colors">
              <span>🇺🇸</span>
              <span>United States</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-footer categories */}
      <div className="bg-[#131a22] text-gray-400 py-6 px-4">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs mb-4">
            {['Amazon Music', 'Amazon Ads', 'Amazon Drive', '6pm', 'AbeBooks', 'ACX', 'Sell on Amazon', 'Amazon Business', 'Amazon Fresh', 'AmazonGlobal', 'Home Services', 'Amazon Ignite', 'Amazon Web Services', 'Audible', 'Book Depository', 'Box Office Mojo', 'ComiXology', 'DPReview', 'Fabric', 'Goodreads', 'IMDb', 'IMDbPro', 'Kindle Direct Publishing', 'Amazon Photos', 'Prime Video Direct', 'Shopbop', 'Amazon Warehouse', 'Whole Foods Market'].map((name) => (
              <button key={name} className="hover:text-white transition-colors">{name}</button>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs mb-3">
            <button className="hover:text-white">Conditions of Use</button>
            <button className="hover:text-white">Privacy Notice</button>
            <button className="hover:text-white">Consumer Health Data Privacy Disclosure</button>
            <button className="hover:text-white">Your Ads Privacy Choices</button>
          </div>
          <p className="text-xs text-center">© 1996-2026, Amazon.com, Inc. or its affiliates</p>
        </div>
      </div>
    </footer>
  );
}
