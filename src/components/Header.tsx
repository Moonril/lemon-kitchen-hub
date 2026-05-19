import { Link } from 'react-router-dom';
import { useRecipeStore } from '@/store/recipe-store';
import { Search, LogIn, LogOut, ChefHat, Sun, Moon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/hooks/use-theme';
import { useLanguageStore, useT } from '@/hooks/use-language';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';

export function Header({ showSearch = true }: { showSearch?: boolean }) {
  const { searchQuery, setSearch } = useRecipeStore();
  const { user, loading } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);
  const t = useT();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 py-4">
        <div className='flex items-center justify-between gap-4 py-4'>
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="inline-flex h-8 w-8 items-center justify-center bg-primary">
              <ChefHat className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-foreground">
              Lemons
            </span>
          </Link>

          {showSearch && (
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder={t('header.search')}
                value={searchQuery}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 w-full border-b-2 border-border bg-transparent pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
              />
            </div>
          )}
        </div>

        <nav className="flex items-center gap-3 shrink-0">
          <div className="flex items-center border border-border" aria-label="Switch language">
            {(['en', 'it'] as const).map((lng) => (
              <button
                key={lng}
                onClick={() => setLanguage(lng)}
                className={`px-2.5 py-1 text-xs font-mono uppercase tracking-widest transition-colors ${
                  language === lng
                    ? 'bg-foreground text-background'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {lng}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5" aria-label="Toggle theme">
            <Sun className="h-3.5 w-3.5 text-muted-foreground" />
            <Switch
              checked={isDark}
              onCheckedChange={toggleTheme}
              aria-label="Toggle dark mode"
            />
            <Moon className="h-3.5 w-3.5 text-muted-foreground" />
          </div>

          {!loading && user && (<Link
              to="/admin"
              className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              {t('header.admin')}
            </Link>)
            }

          
          {user ? (
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.href = '/';
            }}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            {t('header.logout')}
          </button>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogIn className="h-3.5 w-3.5" />
            {t('header.login')}
          </Link>
        )}
        </nav>
      </div>
    </header>
  );
}
