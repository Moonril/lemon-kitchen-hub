import { useState } from 'react';
import { useRecipeStore } from '@/store/recipe-store';
import { Recipe } from '@/types/recipe';
import { toast } from 'sonner';

interface RecipeFormProps {
  recipe?: Recipe | null;
  onClose: () => void;
}

export function RecipeForm({ recipe, onClose }: RecipeFormProps) {
  const { addRecipe, updateRecipe } = useRecipeStore();
  const isEditing = !!recipe;

  const [title, setTitle] = useState(recipe?.title ?? '');
  const [description, setDescription] = useState(recipe?.description ?? '');
  const [category, setCategory] = useState(recipe?.category ?? '');
  const [image, setImage] = useState(recipe?.image ?? '');
  const [prepTime, setPrepTime] = useState(recipe?.prepTime?.toString() ?? '');
  const [ingredients, setIngredients] = useState(recipe?.ingredients?.join('\n') ?? '');
  const [steps, setSteps] = useState(recipe?.steps?.join('\n') ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Title is required';
    if (!description.trim()) e.description = 'Description is required';
    if (!category.trim()) e.category = 'Category is required';
    if (!prepTime || isNaN(Number(prepTime)) || Number(prepTime) <= 0)
      e.prepTime = 'Valid prep time required';
    if (!ingredients.trim()) e.ingredients = 'At least one ingredient required';
    if (!steps.trim()) e.steps = 'At least one step required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      image: image.trim(),
      prepTime: Number(prepTime),
      ingredients: ingredients.split('\n').map((s) => s.trim()).filter(Boolean),
      steps: steps.split('\n').map((s) => s.trim()).filter(Boolean),
    };

    if (isEditing && recipe) {
      updateRecipe(recipe.id, data);
      toast.success('Recipe updated.');
    } else {
      addRecipe(data);
      toast.success('Recipe added to the collection.');
    }
    onClose();
  };

  const fieldClass =
    'mt-1 w-full border-b-2 border-border bg-transparent py-2 text-foreground focus:border-primary focus:outline-none transition-colors';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
        {isEditing ? 'Edit Recipe' : 'New Recipe'}
      </h2>

      <div>
        <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className={fieldClass} />
        {errors.title && <p className="text-xs text-destructive mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Description</label>
        <input value={description} onChange={(e) => setDescription(e.target.value)} className={fieldClass} />
        {errors.description && <p className="text-xs text-destructive mt-1">{errors.description}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Category</label>
          <input value={category} onChange={(e) => setCategory(e.target.value)} className={fieldClass} />
          {errors.category && <p className="text-xs text-destructive mt-1">{errors.category}</p>}
        </div>
        <div>
          <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Prep Time (min)</label>
          <input type="number" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} className={`${fieldClass} tabular-nums font-mono`} />
          {errors.prepTime && <p className="text-xs text-destructive mt-1">{errors.prepTime}</p>}
        </div>
      </div>

      <div>
        <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Image URL</label>
        <input value={image} onChange={(e) => setImage(e.target.value)} className={fieldClass} placeholder="Optional" />
      </div>

      <div>
        <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Ingredients (one per line)</label>
        <textarea value={ingredients} onChange={(e) => setIngredients(e.target.value)} rows={5} className={`${fieldClass} resize-none`} />
        {errors.ingredients && <p className="text-xs text-destructive mt-1">{errors.ingredients}</p>}
      </div>

      <div>
        <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Steps (one per line)</label>
        <textarea value={steps} onChange={(e) => setSteps(e.target.value)} rows={5} className={`${fieldClass} resize-none`} />
        {errors.steps && <p className="text-xs text-destructive mt-1">{errors.steps}</p>}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="bg-foreground px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-background hover:bg-foreground/90 transition-colors active:scale-[0.98]"
        >
          {isEditing ? 'Update' : 'Add Recipe'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="border border-border px-6 py-2.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
