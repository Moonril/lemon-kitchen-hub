export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
  category: string;
  image: string;
  prepTime: number;
  createdAt: number;
}

export type SortOption = 'alphabetical' | 'newest';
export type CategoryFilter = string | null;
