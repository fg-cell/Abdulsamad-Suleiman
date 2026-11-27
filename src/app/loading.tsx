export default function Loading() {
  return (
    <div className="container-x py-32">
      <div className="h-3 w-24 animate-pulse rounded-full bg-line/70" />
      <div className="mt-8 h-14 w-full max-w-3xl animate-pulse rounded-2xl bg-line/50" />
      <div className="mt-4 h-14 w-full max-w-2xl animate-pulse rounded-2xl bg-line/40" />
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="h-44 animate-pulse rounded-2xl border border-line bg-surface/40"
          />
        ))}
      </div>
    </div>
  );
}