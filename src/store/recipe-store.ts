import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Recipe, SortOption } from '@/types/recipe';
import { supabase } from '@/lib/supabase';

interface RecipeStore {
  recipes: Recipe[];
  favorites: string[];
  searchQuery: string;
  filterCategory: string | null;
  filterMaxPrepTime: number | null;
  sortBy: SortOption;

  setSearch: (query: string) => void;
  setFilterCategory: (cat: string | null) => void;
  setFilterMaxPrepTime: (time: number | null) => void;
  setSortBy: (sort: SortOption) => void;
  toggleFavorite: (id: string) => void;
  addRecipe: (recipe: Omit<Recipe, 'id' | 'createdAt'>) => void;
  updateRecipe: (id: string, recipe: Partial<Recipe>) => void;
  deleteRecipe: (id: string) => void;
  fetchRecipes: () => Promise<void>;
  getRecipeById: (id: string) => Promise<Recipe | null>;

  getFilteredRecipes: () => Recipe[];
  getCategories: () => string[];
}

export const useRecipeStore = create<RecipeStore>()(
  persist(
    (set, get) => ({
      recipes: [],
      favorites: [],
      searchQuery: '',
      filterCategory: null,
      filterMaxPrepTime: null,
      sortBy: 'newest',
      //isAuthenticated: false,

      setSearch: (query) => set({ searchQuery: query }),
      setFilterCategory: (cat) => set({ filterCategory: cat }),
      setFilterMaxPrepTime: (time) => set({ filterMaxPrepTime: time }),
      setSortBy: (sort) => set({ sortBy: sort }),


      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [...s.favorites, id],
        })),


      fetchRecipes: async () => {
        const { data, error } = await supabase
          .from('recipes')
          .select('*');

        if (error) {
          console.error(error);
          return;
        }

        const mapped = data.map((r) => ({
          id: r.id,
          title: r.title,
          image: r.image,
          category: r.category,
          prepTime: r.prepTime,
          ingredients: r.ingredients ?? [],
          steps: r.steps ?? [],
          createdAt: new Date(r.created_at).getTime(),
        }));

        set({ recipes: mapped });
      },

      getRecipeById: async (id: string) => {
      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error(error);
        return null;
      }

      return {
        id: data.id,
        title: data.title,
        description: data.description,
        image: data.image,
        category: data.category,
        prepTime: data.prep_time,
        ingredients: data.ingredients ?? [],
        steps: data.steps ?? [],
        createdAt: new Date(data.created_at).getTime(),
      };
    },

      addRecipe: async (recipe) => {
        const { data, error } = await supabase
          .from('recipes')
          .insert([
            {
              title: recipe.title,
              image: recipe.image,
              category: recipe.category,
              prepTime: recipe.prepTime,
              ingredients: recipe.ingredients,
              steps: recipe.steps,
            },
          ])
          .select()
          .single();

        if (error) {
          console.error(error);
          return;
        }

        const newRecipe = {
          id: data.id,
          title: data.title,
          image: data.image,
          category: data.category,
          prepTime: data.prepTime,
          ingredients: data.ingredients ?? [],
          steps: data.steps ?? [],
          createdAt: new Date(data.created_at).getTime(),
        };

        set((s) => ({
          recipes: [...s.recipes, newRecipe],
        }));
      },

      updateRecipe: async (id, updates) => {
        const { error } = await supabase
          .from('recipes')
          .update({
            ...updates,
            prepTime: updates.prepTime,
          })
          .eq('id', id);

        if (error) {
          console.error(error);
          return;
        }

        set((s) => ({
          recipes: s.recipes.map((r) =>
            r.id === id ? { ...r, ...updates } : r
          ),
        }));
      },

      deleteRecipe: async (id) => {
        const { error } = await supabase
          .from('recipes')
          .delete()
          .eq('id', id);

        if (error) {
          console.error(error);
          return;
        }

        set((s) => ({
          recipes: s.recipes.filter((r) => r.id !== id),
          favorites: s.favorites.filter((f) => f !== id),
        }));
      },


      getFilteredRecipes: () => {
        const { recipes, searchQuery, filterCategory, filterMaxPrepTime, sortBy } = get();
        let filtered = [...recipes];

        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (r) =>
              r.title.toLowerCase().includes(q) ||

              r.ingredients.some((i) => i.toLowerCase().includes(q)) ||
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
          sortBy === 'alphabetical'
            ? a.title.localeCompare(b.title)
            : b.createdAt - a.createdAt
        );

        return filtered;
      },

      getCategories: () => {
        const { recipes } = get();
        return [...new Set(recipes.map((r) => r.category))].sort();
      },
    }),
    { 
      name: 'lemons-recipes-store',
      partialize: (state) => ({
        favorites: state.favorites,
        searchQuery: state.searchQuery,
        filterCategory: state.filterCategory,
        filterMaxPrepTime: state.filterMaxPrepTime,
        sortBy: state.sortBy,
      }),
    }
  )
);
