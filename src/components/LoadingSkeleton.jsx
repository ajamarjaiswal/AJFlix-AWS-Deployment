export default function LoadingSkeleton({ variant = 'card' }) {
  if (variant === 'card') {
    return <div className="shrink-0 w-[150px] sm:w-[190px] md:w-[210px] aspect-[2/3] rounded-md skeleton" />
  }
  if (variant === 'hero') {
    return <div className="h-[78vh] sm:h-[90vh] w-full skeleton" />
  }
  if (variant === 'details') {
    return (
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 pt-28">
        <div className="h-[40vh] w-full rounded-xl skeleton mb-8" />
        <div className="h-8 w-1/3 rounded skeleton mb-4" />
        <div className="h-4 w-2/3 rounded skeleton mb-2" />
        <div className="h-4 w-1/2 rounded skeleton" />
      </div>
    )
  }
  if (variant === 'grid') {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="aspect-[2/3] rounded-md skeleton" />
        ))}
      </div>
    )
  }
  return <div className="h-4 w-full rounded skeleton" />
}
