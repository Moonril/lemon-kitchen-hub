import { useState, useEffect, useMemo } from 'react';
import { Header } from '@/components/Header';
import { FilterBar } from '@/components/FilterBar';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeCardSkeleton } from '@/components/RecipeCardSkeleton';
import { useRecipeStore } from '@/store/recipe-store';
import { useT } from '@/hooks/use-language';

export default function HomePage() {
  const t = useT();
  const allRecipes = useRecipeStore((s) => s.recipes);
  const searchQuery = useRecipeStore((s) => s.searchQuery);
  const filterCategory = useRecipeStore((s) => s.filterCategory);
  const filterMaxPrepTime = useRecipeStore((s) => s.filterMaxPrepTime);
  const sortBy = useRecipeStore((s) => s.sortBy);

  const fetchRecipes = useRecipeStore((s) => s.fetchRecipes);

  const recipes = useMemo(() => {
    let filtered = [...allRecipes];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          (r.ingredients ?? []).some((i) => i.toLowerCase().includes(q)) ||
          (r.steps ?? []).some((i) => i.toLowerCase().includes(q)) ||
          r.category.toLowerCase().includes(q)
      );
    }
    if (filterCategory) {
      filtered = filtered.filter((r) => r.category === filterCategory);
    }
    if (filterMaxPrepTime) {
      filtered = filtered.filter((r) => r.prepTime <= filterMaxPrepTime);
    }
    filtered.sort((a, b) =>
      sortBy === 'alphabetical' ? a.title.localeCompare(b.title) : b.createdAt - a.createdAt
    );
    return filtered;
  }, [allRecipes, searchQuery, filterCategory, filterMaxPrepTime, sortBy]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      async function load() {
      await fetchRecipes();
      setLoading(false);
    }

    load();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-6 md:py-12">
        <div className="mb-6">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground">
            {t('home.title')}
          </h1>
          <p className="mt-1 text-sm font-mono uppercase tracking-widest text-muted-foreground">
            {t('home.subtitle')}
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
            <p className="font-display text-xl text-foreground">{t('home.empty.title')}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {t('home.empty.desc')}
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
