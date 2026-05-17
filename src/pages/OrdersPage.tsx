import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { Order } from '../types';
import { useOrders } from '../lib/useOrders';
import OrdersSkeleton from '../components/OrdersSkeleton';

interface OrdersPageProps {
  onNavigate: (page: string, data?: unknown) => void;
}

const buyAgainProducts = [
  {
    name: "Physician's CHOICE Fiber...",
    price: 16.77,
    listPrice: 19.97,
    perUnit: '($0.28/count)',
    off: '-15%',
    delivery: 'Delivery Tomorrow 10AM - 3PM',
    purchased: 'Purchased Apr 2026',
    image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=80',
  },
  {
    name: 'U-100 1ml 31 Gauge 5/1...',
    price: 29.99,
    perUnit: '($0.30/count)',
    delivery: 'FREE delivery Tomorrow 10AM - 3PM',
    purchased: 'Purchased Apr 2026',
    image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg?auto=compress&cs=tinysrgb&w=80',
  },
  {
    name: 'The Diaper Genie Jumbo...',
    price: 19.99,
    perUnit: '($0.02/count)',
    delivery: 'Delivery Tomorrow 10AM - 3PM',
    purchased: 'Purchased Mar 2026',
    image: 'https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=80',
  },
  {
    name: '3-in-1 Charging Station f...',
    price: 49.95,
    perUnit: '($16.65/count)',
    delivery: 'FREE delivery Mon, May 18',
    purchased: 'Purchased Mar 2026',
    image: 'https://images.pexels.com/photos/4792728/pexels-photo-4792728.jpeg?auto=compress&cs=tinysrgb&w=80',
  },
  {
    name: "Rogaine Men's Thickenin...",
    price: 14.49,
    perUnit: '($1.73/fluid ounce)',
    delivery: 'Delivery Tomorrow 10AM - 3PM',
    purchased: 'Purchased Feb 2026',
    image: 'https://images.pexels.com/photos/3992855/pexels-photo-3992855.jpeg?auto=compress&cs=tinysrgb&w=80',
  },
  {
    name: "Dr. Brown's Natural Flow...",
    price: 10.98,
    listPrice: 11.99,
    perUnit: '($1.83/count)',
    off: '-8%',
    delivery: 'Delivery Tomorrow 10AM - 3PM',
    purchased: 'Purchased Jan 2026',
    image: 'https://images.pexels.com/photos/35537/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=80',
  },
];

function ActionButtons({ order, onNavigate }: { order: Order; onNavigate: (page: string, data?: unknown) => void }) {
  const { status } = order;

  if (status === 'Cancelled') {
    return (
      <div className="flex flex-col gap-[6px] w-[180px] flex-shrink-0">
        <ActionBtn yellow>View return/refund status</ActionBtn>
        <ActionBtn>Leave seller feedback</ActionBtn>
        <ActionBtn>Write a product review</ActionBtn>
      </div>
    );
  }

  if (status === 'Processing') {
    return (
      <div className="flex flex-col gap-[6px] w-[180px] flex-shrink-0">
        <ActionBtn yellow>View return label & instructions</ActionBtn>
        <ActionBtn>View return/refund status</ActionBtn>
        <ActionBtn>Leave seller feedback</ActionBtn>
        <ActionBtn>Write a product review</ActionBtn>
      </div>
    );
  }

  // Delivered / Shipped
  return (
    <div className="flex flex-col gap-[6px] w-[180px] flex-shrink-0">
      <ActionBtn yellow>Get product support</ActionBtn>
      <ActionBtn>Track package</ActionBtn>
      <ActionBtn>Return or replace items</ActionBtn>
      <ActionBtn>Share gift receipt</ActionBtn>
      <ActionBtn>Ask Product Question</ActionBtn>
      <ActionBtn>Leave seller feedback</ActionBtn>
      <ActionBtn>Write a product review</ActionBtn>
    </div>
  );
}

function ActionBtn({ children, yellow }: { children: React.ReactNode; yellow?: boolean }) {
  return (
    <button
      className={`w-full text-[12px] leading-tight py-[5px] px-2 rounded-[8px] transition-colors ${
        yellow
          ? 'bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[#0F1111]'
          : 'bg-white hover:bg-[#F7FAFA] border border-[#D5D9D9] text-[#0F1111]'
      }`}
    >
      {children}
    </button>
  );
}

function OrderCard({ order, onNavigate }: { order: Order; onNavigate: (page: string, data?: unknown) => void }) {
  const isCancelled = order.status === 'Cancelled';
  const isDelivered = order.status === 'Delivered';

  const statusHeading = isCancelled
    ? 'Cancelled'
    : isDelivered && order.deliveredDate
    ? `Delivered ${order.deliveredDate}`
    : order.status === 'Shipped' && order.estimatedDelivery
    ? `Arriving ${order.estimatedDelivery}`
    : order.status === 'Processing'
    ? 'Arriving by Monday'
    : order.status;

  return (
    <div className="border border-[#D5D9D9] rounded-lg overflow-hidden bg-white mb-[14px]">
      {/* ---- Header bar ---- */}
      <div className="bg-[#F0F2F2] border-b border-[#D5D9D9] px-[14px] py-[9px] flex items-center justify-between text-[12px]">
        <div className="flex items-center gap-8">
          <div>
            <span className="text-[#565959] uppercase text-[11px] font-normal tracking-wide">ORDER PLACED</span>
            <p className="text-[#565959] text-[12px] leading-none mt-[3px]">{order.date}</p>
          </div>
          <div>
            <span className="text-[#565959] uppercase text-[11px] font-normal tracking-wide">TOTAL</span>
            <p className="text-[#565959] text-[12px] leading-none mt-[3px]">${order.total.toFixed(2)}</p>
          </div>
          <div>
            <span className="text-[#565959] uppercase text-[11px] font-normal tracking-wide">SHIP TO</span>
            <button className="flex items-center gap-[2px] text-[#1A6496] hover:text-[#0F3E82] hover:underline text-[12px] leading-none mt-[3px]">
              {order.shippingAddress.name}
              <ChevronDown className="w-[10px] h-[10px]" />
            </button>
          </div>
        </div>
        <div className="flex flex-col items-end gap-[3px] text-[12px]">
          <span className="text-[#565959] uppercase text-[11px] font-normal tracking-wide">ORDER # {order.id}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('order-details', order)}
              className="text-[#1A6496] hover:text-[#0F3E82] hover:underline"
            >
              View order details
            </button>
            <span className="text-[#565959]">|</span>
            <button
              onClick={() => onNavigate('invoice', order)}
              className="text-[#1A6496] hover:text-[#0F3E82] hover:underline"
            >
              View invoice
            </button>
          </div>
        </div>
      </div>

      {/* ---- Body ---- */}
      <div className="px-[14px] py-[12px]">
        <div className="flex gap-4">
          {/* Left column */}
          <div className="flex-1 min-w-0">
            {/* Status line */}
            <h3 className="text-[18px] font-bold text-[#0F1111] leading-tight">{statusHeading}</h3>
            {order.deliveryNote && (
              <p className="text-[13px] text-[#565959] mt-[2px]">{order.deliveryNote}</p>
            )}
            {isCancelled && !order.deliveryNote && (
              <p className="text-[13px] text-[#565959] mt-[2px]">
                {order.cancellationReason || 'Your order was cancelled. You have not been charged for this order.'}
              </p>
            )}

            {/* Items */}
            {order.items.map((item) => (
              <div key={item.id} className="flex items-start gap-3 mt-[10px]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[52px] h-[52px] object-cover rounded-lg border border-[#D5D9D9] flex-shrink-0 cursor-pointer hover:opacity-90"
                  onClick={() => onNavigate('order-details', order)}
                />
                <div className="min-w-0 pt-[2px]">
                  <p className="text-[13px] text-[#1A6496] hover:text-[#0F3E82] hover:underline cursor-pointer leading-[1.3] line-clamp-2">
                    {item.name}
                  </p>
                  {item.returnDeadline && (
                    <p className="text-[12px] text-[#565959] mt-[3px]">
                      Return or replace items: Eligible through {item.returnDeadline}
                    </p>
                  )}
                  {!isCancelled && (
                    <div className="flex items-center gap-[6px] mt-[6px]">
                      <button className="inline-flex items-center gap-[5px] bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[#0F1111] text-[12px] px-[10px] py-[4px] rounded-full transition-colors">
                        <span className="text-[14px] leading-none">☺</span>
                        Buy it again
                      </button>
                      <button className="bg-white hover:bg-[#F7FAFA] border border-[#D5D9D9] text-[#0F1111] text-[12px] px-[10px] py-[4px] rounded-full transition-colors">
                        View your item
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Cancelled orders also show "When will I get my refund?" */}
            {isCancelled && order.cancellationReason?.includes('refund') && (
              <button className="text-[#1A6496] hover:text-[#0F3E82] hover:underline text-[12px] mt-2">
                When will I get my refund?
              </button>
            )}
          </div>

          {/* Right column: action buttons */}
          <ActionButtons order={order} onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
}

export default function OrdersPage({ onNavigate }: OrdersPageProps) {
  const { orders, loading } = useOrders();
  const [filterPeriod, setFilterPeriod] = useState('past 3 months');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('Orders');

  const tabs = ['Orders', 'Buy Again', 'Not Yet Shipped', 'Digital Orders', 'Amazon Pay'];

  const filteredOrders = orders.filter((order) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      order.id.toLowerCase().includes(q) ||
      order.items.some((item) => item.name.toLowerCase().includes(q))
    );
  });

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-[1050px] mx-auto px-4 pt-3 pb-8">
        {/* Breadcrumb */}
        <div className="text-[12px] flex items-center gap-1 mb-[6px]">
          <button onClick={() => onNavigate('home')} className="text-[#1A6496] hover:text-[#0F3E82] hover:underline">
            Your Account
          </button>
          <span className="text-[#565959]">›</span>
          <span className="text-[#C45500]">Your Orders</span>
        </div>

        <div className="flex gap-5 items-start">
          {/* ===== MAIN COLUMN ===== */}
          <div className="flex-1 min-w-0">
            {/* Title + Search */}
            <div className="flex items-center justify-between mb-[10px]">
              <h1 className="text-[28px] font-normal text-[#0F1111] leading-none">Your Orders</h1>
              <div className="flex items-stretch">
                <div className="relative">
                  <Search className="absolute left-[8px] top-1/2 -translate-y-1/2 w-[13px] h-[13px] text-[#555] pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search all orders"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-[30px] border border-r-0 border-[#D5D9D9] rounded-l-[4px] pl-[26px] pr-2 text-[13px] w-[200px] focus:outline-none focus:ring-1 focus:ring-[#E77600] focus:border-[#E77600] bg-white"
                  />
                </div>
                <button className="h-[30px] px-[12px] bg-[#FEBD69] hover:bg-[#F3A847] border border-[#FEBD69] text-[#0F1111] text-[13px] rounded-r-[4px] whitespace-nowrap transition-colors font-normal">
                  Search Orders
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-[#D5D9D9] mb-[12px]">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-[10px] py-[6px] text-[14px] whitespace-nowrap transition-colors ${
                    activeTab === tab
                      ? 'border-b-[3px] border-[#E77600] text-[#C45500] font-medium -mb-px'
                      : 'text-[#1A6496] hover:text-[#0F3E82]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Order count + period */}
            <div className="flex items-center gap-1 mb-[12px] text-[14px] text-[#0F1111]">
              <span className="font-bold">{filteredOrders.length} orders</span>
              <span className="text-[#565959]">placed in</span>
              <span className="relative inline-flex items-center">
                <select
                  value={filterPeriod}
                  onChange={(e) => setFilterPeriod(e.target.value)}
                  className="appearance-none border border-[#D5D9D9] bg-[#F0F2F2] rounded-[8px] pl-[8px] pr-[22px] py-[3px] text-[13px] cursor-pointer hover:bg-[#E3E6E6] focus:outline-none focus:ring-1 focus:ring-[#E77600] shadow-sm"
                >
                  <option>past 3 months</option>
                  <option>past 6 months</option>
                  <option>2026</option>
                  <option>2025</option>
                  <option>2024</option>
                </select>
                <ChevronDown className="absolute right-[6px] top-1/2 -translate-y-1/2 w-[11px] h-[11px] text-[#565959] pointer-events-none" />
              </span>
            </div>

            {/* Order Cards */}
            {loading ? (
              <OrdersSkeleton />
            ) : filteredOrders.length === 0 ? (
              <div className="border border-[#D5D9D9] rounded-lg p-8 text-center text-[#565959] text-[13px]">
                No orders found.
              </div>
            ) : (
              filteredOrders.map((order) => (
                <OrderCard key={order.id} order={order} onNavigate={onNavigate} />
              ))
            )}

            {/* Pagination */}
            {!loading && filteredOrders.length > 0 && (
              <div className="flex items-center justify-center gap-[2px] mt-[16px] text-[13px]">
                <span className="text-[#565959] px-2">← Previous</span>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <button
                    key={n}
                    className={`min-w-[32px] h-[32px] rounded-lg text-[13px] transition-colors ${
                      n === 1
                        ? 'bg-[#FFD814] border border-[#FCD200] text-[#0F1111] font-bold'
                        : 'text-[#1A6496] hover:text-[#0F3E82] hover:bg-[#F7FAFA]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <span className="text-[#1A6496] hover:underline cursor-pointer px-2">Next →</span>
              </div>
            )}
          </div>

          {/* ===== RIGHT SIDEBAR ===== */}
          <div className="w-[220px] flex-shrink-0 hidden lg:block">
            {/* Amazon Business promo */}
            <div className="border border-[#D5D9D9] rounded-lg p-3 mb-4">
              <div className="flex items-center justify-between mb-1">
                <img src="/image copy copy copy copy.png" alt="Amazon Business" className="h-6 object-contain" />
                <button className="text-[#1A6496] text-[11px] hover:underline">Learn more</button>
              </div>
              <p className="text-[12px] text-[#0F1111] font-bold mb-0.5">$413</p>
              <p className="text-[11px] text-[#565959] mb-2 leading-snug">
                You could have saved in the past year with Amazon Business
              </p>
              <button className="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[#0F1111] text-[12px] py-[5px] rounded-[8px] transition-colors">
                Create a free business account
              </button>
            </div>

            {/* Buy it again */}
            <div className="border border-[#D5D9D9] rounded-lg overflow-hidden">
              <h3 className="text-[15px] font-bold text-[#0F1111] px-[12px] pt-[12px] pb-[8px]">Buy it again</h3>
              {buyAgainProducts.map((p) => (
                <div key={p.name} className="flex gap-[8px] items-start px-[12px] pb-[12px]">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-[52px] h-[52px] object-cover rounded-lg border border-[#D5D9D9] flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] text-[#1A6496] hover:text-[#0F3E82] cursor-pointer leading-[1.3] line-clamp-1 mb-[2px]">
                      {p.name}
                    </p>
                    <div className="flex items-baseline gap-[3px] flex-wrap">
                      {p.off && (
                        <span className="text-[#C45500] text-[12px] font-semibold">{p.off}</span>
                      )}
                      <span className="text-[14px] font-bold text-[#0F1111]">
                        <sup className="text-[10px] font-normal">$</sup>
                        {Math.floor(p.price)}
                        <sup className="text-[10px] font-normal">{(p.price % 1).toFixed(2).slice(1)}</sup>
                      </span>
                      {p.perUnit && (
                        <span className="text-[11px] text-[#565959]">{p.perUnit}</span>
                      )}
                    </div>
                    {p.listPrice && (
                      <p className="text-[11px] text-[#565959]">
                        List: <span className="line-through">${p.listPrice.toFixed(2)}</span>
                      </p>
                    )}
                    <div className="flex items-center gap-[3px] mt-[2px]">
                      <span className="text-[#00A8E1] font-black text-[10px] italic tracking-tight">prime</span>
                    </div>
                    <p className="text-[11px] text-[#565959] leading-snug">{p.delivery}</p>
                    <p className="text-[11px] text-[#565959]">{p.purchased}</p>
                    <button className="mt-[4px] w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[#0F1111] text-[11px] py-[3px] rounded-[20px] transition-colors">
                      Add to cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Top Smart Home Products */}
            <div className="mt-5 border-t border-[#D5D9D9] pt-4">
              <h3 className="text-[14px] font-bold text-[#0F1111] mb-[10px]">Top Smart Home Products For You</h3>
              <div className="space-y-3">
                {[
                  { name: 'Blink Outdoor 4 - Wire...', price: 64.99, image: 'https://images.pexels.com/photos/2249959/pexels-photo-2249959.jpeg?auto=compress&cs=tinysrgb&w=80' },
                  { name: 'Ring Outdoor Camera Bat...', price: 59.99, image: 'https://images.pexels.com/photos/2249959/pexels-photo-2249959.jpeg?auto=compress&cs=tinysrgb&w=80' },
                  { name: 'Amazon Fire TV Stick HD...', price: 24.99, image: 'https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=80' },
                  { name: 'Amazon Fire TV Stick 4K...', price: 31.99, image: 'https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=80' },
                  { name: 'Amazon Fire TV Stick 4K...', price: 39.99, image: 'https://images.pexels.com/photos/6976103/pexels-photo-6976103.jpeg?auto=compress&cs=tinysrgb&w=80' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-[8px] items-start">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[48px] h-[48px] object-cover rounded-lg border border-[#D5D9D9] flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] text-[#1A6496] hover:text-[#0F3E82] cursor-pointer leading-[1.3] line-clamp-1">
                        {item.name}
                      </p>
                      <p className="text-[13px] font-bold text-[#0F1111]">
                        <sup className="text-[10px] font-normal">$</sup>
                        {Math.floor(item.price)}
                        <sup className="text-[10px] font-normal">{(item.price % 1).toFixed(2).slice(1)}</sup>
                      </p>
                      <div className="flex items-center gap-[3px]">
                        <span className="text-[#00A8E1] font-black text-[10px] italic tracking-tight">prime</span>
                        <span className="text-[11px] text-[#565959]">delivery Tomorrow 10AM</span>
                      </div>
                      <button className="mt-[3px] bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-[#0F1111] text-[11px] px-3 py-[3px] rounded-[20px] transition-colors">
                        Add to cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
