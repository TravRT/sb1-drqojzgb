import { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PageLoader, { HomePageSkeleton } from './components/PageLoader';
import HomePage from './pages/HomePage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailsPage from './pages/OrderDetailsPage';
import InvoicePage from './pages/InvoicePage';
import { Order } from './types';

type Page = 'home' | 'orders' | 'order-details' | 'invoice';

// Simulated page load times (ms) to mimic real network latency
const PAGE_DELAYS: Record<Page, number> = {
  home: 600,
  orders: 800,
  'order-details': 400,
  invoice: 300,
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [pendingPage, setPendingPage] = useState<Page | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [navigating, setNavigating] = useState(false);

  const handleNavigate = useCallback((page: string, data?: unknown) => {
    const target = page as Page;
    if (target === currentPage && !data) return;

    setNavigating(true);
    setPendingPage(target);

    const delay = PAGE_DELAYS[target] ?? 500;

    setTimeout(() => {
      if (target === 'order-details' || target === 'invoice') {
        setSelectedOrder(data as Order);
      }
      setCurrentPage(target);
      setPendingPage(null);
      setNavigating(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, delay);
  }, [currentPage]);

  const renderPage = () => {
    // Show skeleton for home page during navigation to it
    if (navigating && pendingPage === 'home') {
      return <HomePageSkeleton />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'orders':
        return <OrdersPage onNavigate={handleNavigate} />;
      case 'order-details':
        if (!selectedOrder) return <OrdersPage onNavigate={handleNavigate} />;
        return <OrderDetailsPage order={selectedOrder} onNavigate={handleNavigate} />;
      case 'invoice':
        if (!selectedOrder) return <OrdersPage onNavigate={handleNavigate} />;
        return <InvoicePage order={selectedOrder} onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <PageLoader loading={navigating} />
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
