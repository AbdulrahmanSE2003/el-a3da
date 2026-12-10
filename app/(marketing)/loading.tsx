export default function MarketingLoading() {
  return (
    <div
      className="px-6 pt-28 pb-20 lg:px-10"
      aria-busy="true"
      aria-live="polite"
    >
      <span className="sr-only">جاري التحميل…</span>

      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="flex flex-col items-center gap-5 text-center">
          <div className="h-7 w-32 rounded-full bg-card" />
          <div className="h-11 w-3/4 max-w-xl rounded-2xl bg-card" />
          <div className="h-11 w-1/2 max-w-md rounded-2xl bg-card" />
          <div className="h-4 w-2/3 max-w-lg rounded-full bg-card/80" />
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-52 rounded-[1.75rem] border border-border/60 bg-card/70"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
