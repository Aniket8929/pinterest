function PinSkeleton() {
  return (
    <div className="animate-pulse break-inside-avoid mb-4">
      <div className="bg-gray-200 rounded-2xl overflow-hidden">
        <div className="w-full h-60 bg-gray-300"></div>
        <div className="p-3 space-y-2">
          <div className="h-3 bg-gray-300 rounded w-3/4"></div>
          <div className="flex items-center gap-2 mt-3">
            <div className="h-3 bg-gray-300 rounded w-24"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PinSkeleton;