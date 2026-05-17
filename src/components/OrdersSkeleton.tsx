function Sk({ className }: { className?: string }) {
  return <div className={`bg-[#EDEDED] rounded-sm animate-pulse ${className ?? ''}`} />;
}

function OrderCardSkeleton() {
  return (
    <div className="border border-[#D5D9D9] rounded-[4px] overflow-hidden bg-white mb-3">
      {/* Header bar */}
      <div className="bg-[#F0F2F2] border-b border-[#D5D9D9] px-[14px] py-[10px] flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="space-y-[5px]">
            <Sk className="h-[10px] w-20" />
            <Sk className="h-[13px] w-24" />
          </div>
          <div className="space-y-[5px]">
            <Sk className="h-[10px] w-10" />
            <Sk className="h-[13px] w-14" />
          </div>
          <div className="space-y-[5px]">
            <Sk className="h-[10px] w-12" />
            <Sk className="h-[13px] w-28" />
          </div>
        </div>
        <div className="space-y-[5px] text-right">
          <Sk className="h-[12px] w-44 ml-auto" />
          <Sk className="h-[12px] w-36 ml-auto" />
        </div>
      </div>
      {/* Body */}
      <div className="px-[14px] py-[14px] flex gap-3">
        <div className="flex-1 space-y-2">
          <Sk className="h-[18px] w-36" />
          <Sk className="h-[12px] w-56" />
          <div className="flex gap-3 mt-1">
            <Sk className="w-[54px] h-[54px] flex-shrink-0" />
            <div className="flex-1 space-y-1.5 pt-1">
              <Sk className="h-[12px] w-full" />
              <Sk className="h-[12px] w-4/5" />
              <Sk className="h-[12px] w-48" />
              <div className="flex gap-2 mt-1">
                <Sk className="h-6 w-24 rounded-full" />
                <Sk className="h-6 w-20 rounded-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="w-[185px] flex-shrink-0 space-y-1.5">
          <Sk className="h-[30px] w-full" />
          <Sk className="h-[30px] w-full" />
          <Sk className="h-[30px] w-full" />
          <Sk className="h-[30px] w-full" />
          <Sk className="h-[30px] w-full" />
        </div>
      </div>
    </div>
  );
}

export default function OrdersSkeleton() {
  return (
    <>
      <OrderCardSkeleton />
      <OrderCardSkeleton />
      <OrderCardSkeleton />
    </>
  );
}
