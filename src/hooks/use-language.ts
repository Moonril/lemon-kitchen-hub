import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'en' | 'it';

const translations = {
  en: {
    'header.search': 'Search recipes, ingredients…',
    'header.admin': 'Admin',
    'header.login': 'Login',
    'header.logout': 'Out',
    'home.title': 'Recipes',
    'home.subtitle': 'Simple food, clearly explained.',
    'home.empty.title': 'Your pantry is empty.',
    'home.empty.desc': 'No lemons found. Try a different ingredient.',
    'filter.all': 'All',
    'filter.any': 'Any',
    'filter.sort.newest': 'Newest',
    'filter.sort.alpha': 'A–Z',
    'recipe.noImage': 'No image',
    'recipe.min': 'min',
    'detail.back': 'back',
    'detail.ingredients': 'ingredients',
    'detail.method': 'method',
    'login.title.login': 'Login',
    'login.title.create': 'Create account',
    'login.button.signup': 'sign in',
    'login.button.login': 'log in',
    'login.description.new': 'new here? create an account',
    'login.description.account': 'new here? create an account',
    'admin.description': 'manage your collection',
    'admin.button.new': 'new recipe',
    'admin.form.edit': 'Edit Recipe',
    'admin.form.new': 'New Recipe',
    'admin.form.title': 'title',
    'admin.form.category': 'category',
    'admin.form.prep': 'prep time (min)',
    'admin.form.image': 'image url',
    'admin.form.ingredients': 'ingredients (one per line)',
    'admin.form.steps': 'steps (one per line)',
    'admin.form.update': 'update',
    'admin.form.save.new': 'new recipe',
    'admin.form.cancel': 'cancel',
  },
  it: {
    'header.search': 'Cerca ricette, ingredienti…',
    'header.admin': 'Admin',
    'header.login': 'Accedi',
    'header.logout': 'Esci',
    'home.title': 'Ricette',
    'home.subtitle': 'Cibo semplice, spiegato chiaramente.',
    'home.empty.title': 'La tua dispensa è vuota.',
    'home.empty.desc': 'Nessun limone trovato. Prova un altro ingrediente.',
    'filter.all': 'Tutte',
    'filter.any': 'Tutti',
    'filter.sort.newest': 'Recenti',
    'filter.sort.alpha': 'A–Z',
    'recipe.noImage': 'Nessuna immagine',
    'recipe.min': 'min',
    'detail.back': 'indietro',
    'detail.ingredients': 'ingredienti',
    'detail.method': 'metodo',
    'login.title.login': 'Login',
    'login.title.create': 'Crea un account',
    'login.button.signup': 'registrati',
    'login.button.login': 'accedi',
    'login.description.new': 'nuovo? crea un account',
    'login.description.account': 'hai già un account? accedi',
    'admin.description': 'gestisci le tue ricette',
    'admin.button.new': 'nuova ricetta',
    'admin.form.edit': 'Modifica Ricetta',
    'admin.form.new': 'Nuova Ricetta',
    'admin.form.title': 'titolo',
    'admin.form.category': 'categoria',
    'admin.form.prep': 'tempo di preparazione',
    'admin.form.image': 'immagine',
    'admin.form.ingredients': 'ingredienti (uno per riga)',
    'admin.form.steps': 'step (uno per riga)',
    'admin.form.update': 'aggiorna',
    'admin.form.save.new': 'salva',
    'admin.form.cancel': 'annulla',
  },
} as const;

type TranslationKey = keyof typeof translations.en;

interface LanguageStore {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (language) => set({ language }),
    }),
    { name: 'lemons-language' }
  )
);

export function useT() {
  const language = useLanguageStore((s) => s.language);
  return (key: TranslationKey) => translations[language][key] ?? key;
}
