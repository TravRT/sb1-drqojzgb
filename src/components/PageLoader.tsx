import { useEffect, useState } from 'react';

interface PageLoaderProps {
  loading: boolean;
}

export default function PageLoader({ loading }: PageLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (loading) {
      setVisible(true);
      setProgress(0);

      const start = Date.now();
      const duration = 700;

      const tick = () => {
        const elapsed = Date.now() - start;
        const pct = Math.min(90, (elapsed / duration) * 90);
        setProgress(pct);
        if (pct < 90) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    } else {
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 300);
      return () => clearTimeout(t);
    }
  }, [loading]);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] h-0.5 transition-all duration-200"
      style={{
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #ff9900, #febd69)',
        transition: progress === 100 ? 'width 0.2s ease, opacity 0.3s ease' : 'width 0.4s ease',
        opacity: progress === 100 ? 0 : 1,
      }}
    />
  );
}

/* Skeleton shimmer for home page product cards */
export function HomePageSkeleton() {
  return (
    <div className="bg-[#eaeded] min-h-screen">
      {/* Hero skeleton */}
      <div className="h-[350px] bg-gray-300 animate-pulse" />

      <div className="max-w-[1500px] mx-auto px-3 -mt-8 relative z-20 pb-10">
        {/* Widget row skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-4 rounded-sm shadow-sm">
              <div className="h-4 w-48 bg-gray-200 rounded animate-pulse mb-4" />
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="space-y-1">
                    <div className="w-full h-20 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Product grid skeleton */}
        <div className="bg-white p-4 rounded-sm shadow-sm">
          <div className="h-5 w-48 bg-gray-200 rounded animate-pulse mb-4" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-2">
                <div className="aspect-square bg-gray-200 rounded animate-pulse" />
                <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                <div className="h-3 w-4/5 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-20 bg-gray-200 rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
