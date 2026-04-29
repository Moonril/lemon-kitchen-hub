import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { Header } from '@/components/Header';
import { RecipeForm } from '@/components/RecipeForm';
import { Recipe } from '@/types/recipe';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/lib/supabase';
import { useT } from '@/hooks/use-language';

export default function AdminPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const navigate = useNavigate();
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const t = useT();
  
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!user) return;

    const fetchRecipes = async () => {
      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error(error);
        toast.error('Error loading recipes');
      } else {
        setRecipes(data || []);
      }
    };

    fetchRecipes();
  }, [user]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    );
  }
  if (!user) return null;

  const reloadRecipes = async () => {
    const { data, error } = await supabase
      .from('recipes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      toast.error('Error reloading recipes');
      return;
    }

    setRecipes(data || []);
  };


  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from('recipes')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Error deleting recipe');
      return;
    }

    setRecipes((prev) => prev.filter((r) => r.id !== id));
    setDeleteConfirm(null);
    toast.success('Recipe deleted');
  };

  const handleEdit = (recipe: Recipe) => {
    setEditingRecipe(recipe);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingRecipe(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-6 md:py-12 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                Admin
              </h1>
              <p className="mt-1 text-xs font-mono uppercase tracking-widest text-muted-foreground">
                {t('admin.description')}
              </p>
            </div>
            <button
              onClick={() => { setEditingRecipe(null); setShowForm(true); }}
              className="inline-flex items-center gap-2 bg-foreground px-4 py-2 text-xs font-mono uppercase tracking-widest text-background hover:bg-foreground/90 transition-colors active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5" />
              {t('admin.button.new')}
            </button>
          </div>

          {showForm && (
            <div className="mb-8 border border-border p-6">
              <RecipeForm recipe={editingRecipe} onClose={async () => {
                  handleFormClose();
                  await reloadRecipes();
                }} />
            </div>
          )}

          <div className="divide-y divide-border border border-border">
            {recipes.map((recipe) => (
              <div key={recipe.id} className="flex items-center justify-between p-4 gap-4">
                <div className="min-w-0">
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    {recipe.category}
                  </span>
                  <h3 className="font-display text-base font-semibold tracking-tight text-foreground truncate">
                    {recipe.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(recipe)}
                    className="p-2 border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
                    aria-label="Edit"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  {deleteConfirm === recipe.id ? (
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleDelete(recipe.id)}
                        className="px-3 py-2 bg-destructive text-destructive-foreground text-xs font-mono uppercase tracking-widest"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(null)}
                        className="px-3 py-2 border border-border text-xs font-mono uppercase tracking-widest text-muted-foreground"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirm(recipe.id)}
                      className="p-2 border border-border text-muted-foreground hover:text-destructive hover:border-destructive transition-colors"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
