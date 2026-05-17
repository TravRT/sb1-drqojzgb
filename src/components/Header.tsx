import { useState } from 'react';
import { MapPin, Menu, Search } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartCount?: number;
}

export default function Header({ currentPage, onNavigate, cartCount = 0 }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('All');
  const isOrdersPage = currentPage === 'orders' || currentPage === 'order-details' || currentPage === 'invoice';

  const navLinks = [
    'All',
    'Same-Day Delivery',
    'Amazon Haul',
    'Medical Care',
    'Keep Shopping For',
    'Amazon Basics',
    'Groceries',
    'Buy Again',
    'Audible',
    'Pet Supplies',
    'Amazon Business',
    'Beauty & Personal Care',
    'Browsing History',
    'Handmade',
    'Subscribe & Save',
    'Pharmacy',
    'Computers',
    'Sell',
    'Livestreams',
    'Video Games',
    'Customer Service',
    "Dillon's Amazon.com",
  ];

  return (
    <header className="w-full z-50">
      {/* Top bar */}
      <div className="sticky top-0 z-50 bg-[#131921] flex items-center gap-1 px-2 py-2">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex-shrink-0 border-2 border-transparent hover:border-[#e77600] rounded px-2 py-1 mr-1"
        >
          <img src="/image copy copy copy copy copy.png" alt="Amazon Prime" className="h-10 object-contain" />
        </button>

        {/* Deliver to — hidden on orders/order-details/invoice pages */}
        {!isOrdersPage && (
          <button className="hidden lg:flex flex-col items-start border-2 border-transparent hover:border-[#e77600] rounded px-1 py-1 flex-shrink-0 min-w-[110px]">
            <span className="text-[#ccc] text-[11px] leading-none">Deliver to Dillon</span>
            <div className="flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-white flex-shrink-0" />
              <span className="font-bold text-white text-[13px] leading-none">Cottage G... 55016</span>
            </div>
          </button>
        )}

        {/* Search bar */}
        <div className="flex-1 flex items-stretch rounded-md overflow-hidden mx-1" style={{ height: '40px' }}>
          <div className="relative flex-shrink-0">
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="h-full bg-[#f3f3f3] text-gray-800 text-xs px-2 pr-6 border-r border-gray-300 cursor-pointer appearance-none rounded-l-md focus:outline-none"
              style={{ minWidth: '60px' }}
            >
              <option>All</option>
              <option>Electronics</option>
              <option>Books</option>
              <option>Computers</option>
              <option>Clothing</option>
              <option>Home</option>
              <option>Toys</option>
              <option>Sports</option>
            </select>
            <svg viewBox="0 0 10 6" className="absolute right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-1.5 pointer-events-none" fill="#555"><path d="M0 0 L5 6 L10 0Z"/></svg>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Amazon"
            className="flex-1 px-4 text-gray-900 text-sm focus:outline-none bg-white"
          />
          <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 flex items-center transition-colors flex-shrink-0 rounded-r-md">
            <Search className="w-5 h-5 text-gray-900" />
          </button>
        </div>

        {/* Language */}
        <button className="hidden xl:flex items-center gap-1 border-2 border-transparent hover:border-[#e77600] rounded px-1 py-1 text-white flex-shrink-0">
          {/* US flag SVG */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 14" className="w-5 h-3.5 flex-shrink-0">
            <rect width="20" height="14" fill="#B22234"/>
            <rect y="1.077" width="20" height="1.077" fill="white"/>
            <rect y="3.231" width="20" height="1.077" fill="white"/>
            <rect y="5.385" width="20" height="1.077" fill="white"/>
            <rect y="7.538" width="20" height="1.077" fill="white"/>
            <rect y="9.692" width="20" height="1.077" fill="white"/>
            <rect y="11.846" width="20" height="1.077" fill="white"/>
            <rect width="8" height="7.538" fill="#3C3B6E"/>
            <g fill="white" fontSize="1.4">
              {[0,1,2,3,4].map(row =>
                [0,1,2,3,4,5].filter(col => !((row % 2 === 1) && col === 5)).map(col => (
                  <circle key={`${row}-${col}`}
                    cx={0.67 + col * 1.33 + (row % 2 === 1 ? 0.665 : 0)}
                    cy={0.77 + row * 1.5}
                    r="0.45"
                  />
                ))
              )}
            </g>
          </svg>
          <span className="text-[13px] font-medium">EN</span>
          <svg viewBox="0 0 10 6" className="w-2.5 h-1.5 fill-white flex-shrink-0">
            <path d="M0 0 L5 6 L10 0Z"/>
          </svg>
        </button>

        {/* Hello Dillon / Account */}
        <button className="hidden md:flex flex-col items-start border-2 border-transparent hover:border-[#e77600] rounded px-1 py-1 flex-shrink-0">
          <span className="text-white text-[11px] leading-none">Hello, Dillon</span>
          <div className="flex items-center gap-0.5 mt-0.5">
            <span className="font-bold text-white text-[13px] leading-none">Account & Lists</span>
            <svg viewBox="0 0 10 6" className="w-2.5 h-1.5 fill-white flex-shrink-0">
              <path d="M0 0 L5 6 L10 0Z"/>
            </svg>
          </div>
        </button>

        {/* Returns & Orders */}
        <button
          onClick={() => onNavigate('orders')}
          className={`hidden md:flex flex-col items-start border-2 rounded px-1 py-1 flex-shrink-0 transition-colors ${
            currentPage === 'orders' || currentPage === 'order-details' || currentPage === 'invoice'
              ? 'border-[#e77600]'
              : 'border-transparent hover:border-[#e77600]'
          }`}
        >
          <span className="text-white text-[11px] leading-none">Returns</span>
          <span className="font-bold text-white text-[13px] leading-none mt-0.5">& Orders</span>
        </button>

        {/* Cart */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-1 border-2 border-transparent hover:border-[#e77600] rounded px-1 py-1 flex-shrink-0 ml-1"
        >
          <div className="relative flex items-end">
            <svg viewBox="0 0 38 34" className="w-10 h-9" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Cart body */}
              <path d="M4 4H8L11 22H30L33 10H14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Wheels */}
              <circle cx="14" cy="29" r="2.5" fill="white"/>
              <circle cx="28" cy="29" r="2.5" fill="white"/>
            </svg>
            <span className="absolute top-0 left-1/2 -translate-x-1 text-[#f08804] text-[18px] font-bold leading-none" style={{ fontFamily: 'Arial, sans-serif' }}>
              {cartCount}
            </span>
          </div>
          <span className="font-bold text-white text-[13px] hidden md:block">Cart</span>
        </button>
      </div>

      {/* Nav bar */}
      <div className="bg-[#232f3e] flex items-center overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {/* All menu button */}
        <button className="flex items-center gap-1 px-3 py-2 text-white hover:bg-[#37475a] whitespace-nowrap text-sm font-bold flex-shrink-0 border-2 border-transparent hover:border-white transition-colors">
          <Menu className="w-4 h-4" />
          <span>All</span>
        </button>
        {/* Alexa for shopping */}
        <button className="flex items-center gap-[5px] mx-2 px-4 py-[5px] bg-white rounded-full border border-[#D5D9D9] whitespace-nowrap flex-shrink-0 hover:bg-gray-50 transition-colors">
          <span style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', color: '#00A8E1', fontSize: '15px', fontWeight: 400 }}>alexa</span>
          <span style={{ color: '#555', fontSize: '13px', fontWeight: 400 }}>for shopping</span>
        </button>
        {navLinks.slice(1).map((link) => (
          <button
            key={link}
            className="px-3 py-2 text-white hover:bg-[#37475a] whitespace-nowrap text-sm flex-shrink-0 border-2 border-transparent hover:border-white transition-colors"
          >
            {link}
          </button>
        ))}
      </div>
    </header>
  );
}

export function StarRating({ rating, count }: { rating: number; count: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className="text-[#f90] text-sm leading-none">
            {i <= fullStars ? '★' : i === fullStars + 1 && hasHalf ? '⯨' : '☆'}
          </span>
        ))}
      </div>
      <span className="text-[#1A6496] text-sm hover:text-[#c45500] cursor-pointer">
        {count.toLocaleString()}
      </span>
    </div>
  );
}
