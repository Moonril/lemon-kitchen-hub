import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { Recipe } from '@/types/recipe';
import { useT } from '@/hooks/use-language';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const t = useT();
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
    >
      <Link
        to={`/recipe/${recipe.id}`}
        className="group block border border-border overflow-hidden active:scale-[0.98] transition-transform"
      >
        <div className="aspect-[4/3] overflow-hidden bg-secondary">
          {recipe.image ? (
            <img
              src={recipe.image}
              alt={recipe.title}
              className="h-full w-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-200"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground text-sm font-mono">
              {t('recipe.noImage')}
            </div>
          )}
        </div>
        <div className="p-4">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            {recipe.category}
          </span>
          <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-foreground leading-snug">
            {recipe.title}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
            {recipe.description}
          </p>
          <div className="mt-3 flex items-center gap-1.5 text-xs font-mono text-muted-foreground tabular-nums">
            <Clock className="h-3.5 w-3.5" />
            {recipe.prepTime} {t('recipe.min')}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
