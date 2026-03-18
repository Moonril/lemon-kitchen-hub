import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { FilterBar } from '@/components/FilterBar';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeCardSkeleton } from '@/components/RecipeCardSkeleton';
import { useRecipeStore } from '@/store/recipe-store';

export default function HomePage() {
  const recipes = useRecipeStore((s) => s.getFilteredRecipes());
  const searchQuery = useRecipeStore((s) => s.searchQuery);
  const filterCategory = useRecipeStore((s) => s.filterCategory);
  const filterMaxPrepTime = useRecipeStore((s) => s.filterMaxPrepTime);
  const sortBy = useRecipeStore((s) => s.sortBy);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-6 md:py-12">
        <div className="mb-6">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground">
            Recipes
          </h1>
          <p className="mt-1 text-sm font-mono uppercase tracking-widest text-muted-foreground">
            Simple food, clearly explained.
          </p>
        </div>

        <FilterBar />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <RecipeCardSkeleton key={i} />
            ))}
          </div>
        ) : recipes.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-xl text-foreground">Your pantry is empty.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              No lemons found. Try a different ingredient.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
