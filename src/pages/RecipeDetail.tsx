import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Heart } from 'lucide-react';
import { Header } from '@/components/Header';
import { useRecipeStore } from '@/store/recipe-store';
import { useEffect, useState } from 'react';
import { Recipe } from '@/types/recipe';
import { useLanguageStore, useT } from '@/hooks/use-language';

export default function RecipeDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const recipes = useRecipeStore((s) => s.recipes);
  const favorites = useRecipeStore((s) => s.favorites);
  const toggleFavorite = useRecipeStore((s) => s.toggleFavorite);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const t = useT();

  const isFav = id ? favorites.includes(id) : false;

  
  const getRecipeById = useRecipeStore((s) => s.getRecipeById);
  
  useEffect(() => {
    
    
    async function load() {
      let r = recipes.find((r) => r.id === id);

      if (!r && id) {
        const fetched = await getRecipeById(id);

        if (fetched) {
          useRecipeStore.setState((s) => ({
            recipes: [...s.recipes, fetched],
          }));
          //console.log(recipe.image);
          
        }

        r = fetched;
      }

      setRecipe(r || null);
      setLoading(false);
    }

    load();
  }, [id]);
  
  if (loading) {
    return <div className="p-10">Loading...</div>;
  }
  
  if (!recipe) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-24 text-center">
          <p className="font-display text-xl text-foreground">Recipe not found.</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 text-sm font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Back to recipes
          </button>
        </div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-6 md:py-12 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        >
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t('detail.back')}
          </button>

          {recipe.image && (
            <div className="aspect-[16/9] overflow-hidden border border-border mb-8">
              <img
                src={recipe.image}
                alt={recipe.title}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                {recipe.category}
              </span>
              <h1 className="mt-1 font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                {recipe.title}
              </h1>
            </div>
            <button
              onClick={() => toggleFavorite(recipe.id)}
              className="shrink-0 mt-2 p-2 border border-border hover:border-foreground transition-colors active:scale-95"
              aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart
                className={`h-5 w-5 transition-colors ${isFav ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
              />
            </button>
          </div>

          <div className="flex items-center gap-1.5 mt-4 text-xs font-mono text-muted-foreground tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            Prep {recipe.prepTime} min
          </div>

          <div className="grid md:grid-cols-[1fr_2fr] gap-8 mt-10">
            {/* Ingredients */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                {t('detail.ingredients')}
              </h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                  <li
                    key={i}
                    className="text-base leading-relaxed text-foreground border-b border-border pb-2"
                  >
                    {ing}
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
                {t('detail.method')}
              </h2>
              <ol className="space-y-4">
                {recipe.steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="shrink-0 flex items-center justify-center h-7 w-7 border border-border text-xs font-mono tabular-nums text-muted-foreground">
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-foreground pt-0.5">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
