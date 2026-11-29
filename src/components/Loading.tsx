export default function Loading() {
  return (
    <div className="space-y-6">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-white border border-neutral-200 p-6 space-y-4 animate-pulse">
          <div className="h-6 bg-neutral-200 w-1/3" />
          <div className="h-4 bg-neutral-100 w-2/3" />
          <div className="flex gap-2">
            <div className="h-6 bg-neutral-100 rounded-full w-16" />
            <div className="h-6 bg-neutral-100 rounded-full w-20" />
            <div className="h-6 bg-neutral-100 rounded-full w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}
