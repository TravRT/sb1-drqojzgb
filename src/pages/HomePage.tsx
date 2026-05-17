import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import { StarRating } from '../components/Header';

interface HomePageProps {
  onNavigate: (page: string, data?: unknown) => void;
}

const heroBanners = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=1400',
    title: 'Memorial Day Sale',
    subtitle: 'Up to 40% off\nstarts today',
    bg: '#1a3a5c',
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=1400',
    title: 'Shop Amazon devices',
    subtitle: 'Save on Echo, Fire TV, Kindle and more',
    bg: '#232f3e',
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/5632397/pexels-photo-5632397.jpeg?auto=compress&cs=tinysrgb&w=1400',
    title: 'Spring Deals',
    subtitle: 'Save big across every category',
    bg: '#c8511b',
  },
];

const pickupItems = [
  { name: 'Lenovo ThinkPad X1 Ca...', image: '/image copy copy.png' },
  { name: 'Lenovo X1 Carbon Gen...', image: 'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Microsoft Surface Pro 2...', image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Lenovo Chromebook D...', image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=200' },
];

const continueDeals = [
  { name: 'Roku Streaming Stick 4K', image: 'https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Samsonite Luggage 28"', image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Apple EarPods USB-C', image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'ASUS ROG GPU', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=200' },
];

const keepShoppingCategories = [
  { name: 'Computer monitors', viewed: '10 viewed', image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Audio & video lens cl...', viewed: '4 viewed', image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'USB hubs', viewed: '2 viewed', image: 'https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Bed pillows & positio...', viewed: '1 viewed', image: 'https://images.pexels.com/photos/1629182/pexels-photo-1629182.jpeg?auto=compress&cs=tinysrgb&w=200' },
];

const buyAgainItems = [
  { name: 'Disposable Syringes 100pk', image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Pampers Baby Wipes', image: 'https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Lysol Disinfectant Spray', image: 'https://images.pexels.com/photos/4239013/pexels-photo-4239013.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Nitrile Gloves 100-pack', image: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=200' },
];

const dealsRelatedItems = [
  { name: 'Solar Panel Kit', image: 'https://images.pexels.com/photos/9875441/pexels-photo-9875441.jpeg?auto=compress&cs=tinysrgb&w=200', off: '35%' },
  { name: 'Men\'s Classic Pullover', image: 'https://images.pexels.com/photos/769749/pexels-photo-769749.jpeg?auto=compress&cs=tinysrgb&w=200', off: '20%' },
  { name: 'USB-C Hub 7-in-1', image: 'https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=200', off: '15%' },
  { name: 'PCIe NVMe SSD 2TB', image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=200', off: '25%' },
];

const amazonDevicesDeals = [
  { name: 'Echo Dot (5th Gen)', image: 'https://images.pexels.com/photos/4790268/pexels-photo-4790268.jpeg?auto=compress&cs=tinysrgb&w=200', off: '20%', badge: 'Deal selling fast' },
  { name: 'Hisense 65" TV', image: 'https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=200', off: '15%', badge: 'Top brand deal' },
  { name: 'Echo Show 8', image: 'https://images.pexels.com/photos/4790268/pexels-photo-4790268.jpeg?auto=compress&cs=tinysrgb&w=200', off: '42%', badge: 'Ends in 03:49:32' },
  { name: 'Ring Floodlight Camera', image: 'https://images.pexels.com/photos/2249959/pexels-photo-2249959.jpeg?auto=compress&cs=tinysrgb&w=200', off: '25%', badge: 'Limited time deal' },
];

const techDeals = [
  { name: 'PC', image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Wireless', image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Software', image: 'https://images.pexels.com/photos/270366/pexels-photo-270366.jpeg?auto=compress&cs=tinysrgb&w=200' },
  { name: 'Home entertainment', image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=200' },
];

const relatedViewed = [
  { name: 'Logitech MX Master 3S', price: 69.99, image: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg?auto=compress&cs=tinysrgb&w=200', rating: 4.7, reviews: 12840 },
  { name: 'Samsung T7 Portable SSD 1TB', price: 84.99, originalPrice: 109.99, image: 'https://images.pexels.com/photos/2582928/pexels-photo-2582928.jpeg?auto=compress&cs=tinysrgb&w=200', rating: 4.8, reviews: 54302 },
  { name: 'Anker 65W USB-C GaN Charger', price: 35.99, image: 'https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=200', rating: 4.6, reviews: 22901 },
  { name: 'Dell 27" 4K IPS Monitor', price: 329.99, originalPrice: 399.99, image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=200', rating: 4.5, reviews: 8734 },
  { name: 'Keychron K2 Mechanical Keyboard', price: 89.99, image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=200', rating: 4.6, reviews: 19043 },
  { name: 'LG UltraWide 34" Monitor', price: 449.99, originalPrice: 549.99, image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=200', rating: 4.4, reviews: 6320 },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  const [bannerIndex, setBannerIndex] = useState(0);
  const [addedToCart, setAddedToCart] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setBannerIndex((i) => (i + 1) % heroBanners.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const banner = heroBanners[bannerIndex];

  return (
    <div className="bg-[#eaeded] min-h-screen">
      {/* Hero Banner */}
      <div className="relative overflow-hidden" style={{ height: '350px' }}>
        <img
          src={banner.image}
          alt="Sale"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to right, ${banner.bg}cc, ${banner.bg}44 60%, transparent)` }} />
        <div className="relative z-10 h-full flex items-center max-w-[1500px] mx-auto px-16">
          <div>
            <p className="text-white text-xl font-medium mb-1">{banner.title}</p>
            <p className="text-white text-4xl font-bold leading-tight whitespace-pre-line">{banner.subtitle}</p>
          </div>
        </div>
        {/* Arrows */}
        <button
          onClick={() => setBannerIndex((i) => (i - 1 + heroBanners.length) % heroBanners.length)}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full w-10 h-16 flex items-center justify-center shadow z-20 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={() => setBannerIndex((i) => (i + 1) % heroBanners.length)}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full w-10 h-16 flex items-center justify-center shadow z-20 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        {/* Bottom gradient to page bg */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#eaeded] to-transparent z-10" />
      </div>

      {/* Content grid */}
      <div className="max-w-[1500px] mx-auto px-3 -mt-8 relative z-20 pb-10">

        {/* Row 1: 4 widget cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          {/* Pick up where you left off */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Pick up where you left off</h3>
            <div className="grid grid-cols-2 gap-2">
              {pickupItems.map((item) => (
                <div key={item.name} className="cursor-pointer group">
                  <div className="w-full aspect-square overflow-hidden bg-[#f7f7f7] mb-1">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:opacity-90" />
                  </div>
                  <p className="text-xs text-gray-700 group-hover:text-[#c45500] leading-snug">{item.name}</p>
                </div>
              ))}
            </div>
            <button className="text-[#1A6496] text-sm mt-3 hover:text-[#c45500] hover:underline block">
              Laptop computers
            </button>
          </div>

          {/* Continue shopping deals */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Continue shopping deals</h3>
            <div className="grid grid-cols-2 gap-2">
              {continueDeals.map((item) => (
                <div key={item.name} className="cursor-pointer group">
                  <div className="w-full aspect-square overflow-hidden bg-[#f7f7f7] mb-1">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:opacity-90" />
                  </div>
                  <p className="text-xs text-gray-700 group-hover:text-[#c45500] leading-snug">{item.name}</p>
                </div>
              ))}
            </div>
            <button className="text-[#1A6496] text-sm mt-3 hover:text-[#c45500] hover:underline block">
              See more deals
            </button>
          </div>

          {/* Keep shopping for */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Keep shopping for</h3>
            <div className="grid grid-cols-2 gap-2">
              {keepShoppingCategories.map((item) => (
                <div key={item.name} className="cursor-pointer group">
                  <div className="w-full aspect-square overflow-hidden bg-[#f7f7f7] mb-1">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:opacity-90" />
                  </div>
                  <p className="text-xs text-gray-700 group-hover:text-[#c45500] leading-snug font-medium">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.viewed}</p>
                </div>
              ))}
            </div>
            <button className="text-[#1A6496] text-sm mt-3 hover:text-[#c45500] hover:underline block">
              View your browsing history
            </button>
          </div>

          {/* Buy again */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Buy again</h3>
            <div className="grid grid-cols-2 gap-2">
              {buyAgainItems.map((item) => (
                <div key={item.name} className="cursor-pointer group">
                  <div className="w-full aspect-square overflow-hidden bg-[#f7f7f7] mb-1">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:opacity-90" />
                  </div>
                  <p className="text-xs text-gray-700 group-hover:text-[#c45500] leading-snug">{item.name}</p>
                </div>
              ))}
            </div>
            <button className="text-[#1A6496] text-sm mt-3 hover:text-[#c45500] hover:underline block">
              More in Buy Again
            </button>
          </div>
        </div>

        {/* Row 2: 4 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          {/* Deals related to items saved */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Deals related to items you've saved</h3>
            <div className="grid grid-cols-2 gap-2">
              {dealsRelatedItems.map((item) => (
                <div key={item.name} className="cursor-pointer group relative">
                  <div className="w-full aspect-square overflow-hidden bg-[#f7f7f7] mb-1">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:opacity-90" />
                  </div>
                  <p className="text-xs text-gray-700 group-hover:text-[#c45500] leading-snug">{item.name}</p>
                </div>
              ))}
            </div>
            <button className="text-[#1A6496] text-sm mt-3 hover:text-[#c45500] hover:underline block">
              See more deals
            </button>
          </div>

          {/* Save on Amazon Devices */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Save on Amazon Devices</h3>
            <div className="grid grid-cols-2 gap-2">
              {amazonDevicesDeals.map((item) => (
                <div key={item.name} className="cursor-pointer group relative">
                  <div className="relative w-full aspect-square overflow-hidden bg-[#f7f7f7]">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:opacity-90" />
                    <span className="absolute top-1 left-1 bg-[#c45500] text-white text-[9px] font-bold px-1 py-0.5 rounded-sm leading-none">
                      {item.off} off
                    </span>
                  </div>
                  <p className="text-[10px] text-[#c45500] font-medium mt-0.5">{item.badge}</p>
                </div>
              ))}
            </div>
            <button className="text-[#1A6496] text-sm mt-2 hover:text-[#c45500] hover:underline block">
              See more
            </button>
          </div>

          {/* Deals on tech */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Deals on tech</h3>
            <div className="grid grid-cols-2 gap-2">
              {techDeals.map((item) => (
                <div key={item.name} className="cursor-pointer group">
                  <div className="w-full aspect-square overflow-hidden bg-[#f7f7f7] mb-1">
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain group-hover:opacity-90" />
                  </div>
                  <p className="text-xs text-gray-700 group-hover:text-[#c45500] leading-snug">{item.name}</p>
                </div>
              ))}
            </div>
            <button className="text-[#1A6496] text-sm mt-3 hover:text-[#c45500] hover:underline block">
              Shop all tech deals
            </button>
          </div>

          {/* Shop gift cards */}
          <div className="bg-white p-4 rounded-sm shadow-sm">
            <h3 className="text-base font-bold text-gray-900 mb-3">Shop 450+ gift card brands</h3>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Gift Cards"
                className="w-full h-48 object-cover rounded-sm"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                {/* Apple card */}
                <div className="bg-white rounded-lg shadow-md px-4 py-2 flex items-center gap-2 w-36">
                  <div className="w-6 h-6 bg-gradient-to-br from-gray-100 to-gray-300 rounded flex items-center justify-center text-xs font-bold">
                  </div>
                  <span className="text-xs font-bold text-gray-700">Apple</span>
                </div>
                {/* Amazon card */}
                <div className="bg-[#131921] rounded-lg shadow-md px-4 py-2 flex items-center gap-2 w-36">
                  <span className="text-white font-black text-sm">amazon</span>
                </div>
                {/* DoorDash card */}
                <div className="bg-[#ef3d2d] rounded-lg shadow-md px-4 py-2 flex items-center w-36">
                  <span className="text-white font-bold text-xs">DoorDash</span>
                </div>
              </div>
            </div>
            <button className="text-[#1A6496] text-sm mt-3 hover:text-[#c45500] hover:underline block">
              Shop gift cards
            </button>
          </div>
        </div>

        {/* Related to items you've viewed */}
        <div className="bg-white p-4 rounded-sm shadow-sm mb-3">
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-xl font-bold text-gray-900">Related to items you've viewed</h2>
            <button className="text-[#1A6496] text-sm hover:text-[#c45500] hover:underline">See more</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {relatedViewed.map((product) => (
              <div key={product.name} className="cursor-pointer group">
                <div className="bg-[#f7f7f7] mb-2 aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-gray-800 group-hover:text-[#c45500] leading-snug mb-1 line-clamp-2">
                  {product.name}
                </p>
                <StarRating rating={product.rating} count={product.reviews} />
                <div className="flex items-baseline gap-0.5 mt-1">
                  <span className="text-xs text-gray-900 self-start mt-0.5">$</span>
                  <span className="text-base font-medium text-gray-900">{Math.floor(product.price)}</span>
                  <span className="text-xs text-gray-900">{(product.price % 1).toFixed(2).slice(1)}</span>
                </div>
                {product.originalPrice && (
                  <p className="text-xs text-gray-500">
                    Was: <span className="line-through">${product.originalPrice.toFixed(2)}</span>
                  </p>
                )}
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[#00a8e1] font-black text-xs">prime</span>
                  <span className="text-xs text-gray-600">FREE Delivery</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Sellers section */}
        <div className="bg-white p-4 rounded-sm shadow-sm mb-3">
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-xl font-bold text-gray-900">Best Sellers &amp; More</h2>
            <button className="text-[#1A6496] text-sm hover:text-[#c45500] hover:underline">See all</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
            {mockProducts.map((product) => (
              <div key={product.id} className="cursor-pointer group">
                <div className="relative bg-[#f7f7f7] aspect-square overflow-hidden mb-2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <span className="absolute top-0 left-0 bg-[#c45500] text-white text-[10px] font-bold px-2 py-0.5">
                      {product.badge}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="absolute top-0 right-0 bg-[#cc0c39] text-white text-[10px] font-bold px-1.5 py-0.5">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-800 group-hover:text-[#c45500] line-clamp-2 mb-1 leading-snug">
                  {product.name}
                </p>
                <StarRating rating={product.rating} count={product.reviewCount} />
                <div className="flex items-baseline gap-0.5 mt-1">
                  <span className="text-xs text-gray-900 self-start mt-0.5">$</span>
                  <span className="text-xl font-medium text-gray-900">{Math.floor(product.price)}</span>
                  <span className="text-xs text-gray-900">{(product.price % 1).toFixed(2).slice(1)}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-gray-500 line-through ml-1">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>
                {product.prime && (
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[#00a8e1] font-black text-xs">prime</span>
                    <span className="text-xs text-gray-600">FREE Delivery</span>
                  </div>
                )}
                <button
                  onClick={() => {
                    setAddedToCart(product.id);
                    setTimeout(() => setAddedToCart(null), 2000);
                  }}
                  className={`mt-2 w-full py-1.5 text-sm rounded-full transition-all ${
                    addedToCart === product.id
                      ? 'bg-[#f0c14b] border border-[#a88734] text-gray-900'
                      : 'bg-[#ffd814] border border-[#fcd200] text-gray-900 hover:bg-[#f7ca00]'
                  }`}
                >
                  {addedToCart === product.id ? 'Added to Cart' : 'Add to cart'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sign in box */}
        <div className="bg-white p-4 rounded-sm shadow-sm text-center">
          <p className="text-sm text-gray-600 mb-2">See personalized recommendations</p>
          <button className="bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] text-gray-900 font-medium px-8 py-2 rounded-sm text-sm transition-colors">
            Sign in
          </button>
          <p className="text-xs text-gray-500 mt-3">
            New customer?{' '}
            <button className="text-[#1A6496] hover:text-[#c45500] hover:underline">Start here</button>
          </p>
        </div>
      </div>
    </div>
  );
}
