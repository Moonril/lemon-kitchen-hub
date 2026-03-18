export function RecipeCardSkeleton() {
  return (
    <div className="border border-border overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-lemon-50" />
      <div className="p-4 space-y-2">
        <div className="h-3 w-16 bg-secondary" />
        <div className="h-5 w-3/4 bg-secondary" />
        <div className="h-3 w-full bg-secondary" />
        <div className="h-3 w-12 bg-secondary mt-3" />
      </div>
    </div>
  );
}
