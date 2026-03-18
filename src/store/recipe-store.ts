import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Recipe, SortOption } from '@/types/recipe';
import { seedRecipes } from '@/data/seed-recipes';

interface RecipeStore {
  recipes: Recipe[];
  favorites: string[];
  searchQuery: string;
  filterCategory: string | null;
  filterMaxPrepTime: number | null;
  sortBy: SortOption;
  isAuthenticated: boolean;

  setSearch: (query: string) => void;
  setFilterCategory: (cat: string | null) => void;
  setFilterMaxPrepTime: (time: number | null) => void;
  setSortBy: (sort: SortOption) => void;
  toggleFavorite: (id: string) => void;
  addRecipe: (recipe: Omit<Recipe, 'id' | 'createdAt'>) => void;
  updateRecipe: (id: string, recipe: Partial<Recipe>) => void;
  deleteRecipe: (id: string) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;

  getFilteredRecipes: () => Recipe[];
  getCategories: () => string[];
}

export const useRecipeStore = create<RecipeStore>()(
  persist(
    (set, get) => ({
      recipes: seedRecipes,
      favorites: [],
      searchQuery: '',
      filterCategory: null,
      filterMaxPrepTime: null,
      sortBy: 'newest',
      isAuthenticated: false,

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

      addRecipe: (recipe) =>
        set((s) => ({
          recipes: [
            ...s.recipes,
            { ...recipe, id: crypto.randomUUID(), createdAt: Date.now() },
          ],
        })),

      updateRecipe: (id, data) =>
        set((s) => ({
          recipes: s.recipes.map((r) => (r.id === id ? { ...r, ...data } : r)),
        })),

      deleteRecipe: (id) =>
        set((s) => ({
          recipes: s.recipes.filter((r) => r.id !== id),
          favorites: s.favorites.filter((f) => f !== id),
        })),

      login: (email, password) => {
        if (email === 'admin@lemons.co' && password === 'lemons123') {
          set({ isAuthenticated: true });
          return true;
        }
        return false;
      },

      logout: () => set({ isAuthenticated: false }),

      getFilteredRecipes: () => {
        const { recipes, searchQuery, filterCategory, filterMaxPrepTime, sortBy } = get();
        let filtered = [...recipes];

        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (r) =>
              r.title.toLowerCase().includes(q) ||
              r.description.toLowerCase().includes(q) ||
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
    { name: 'lemons-recipes-store' }
  )
);
