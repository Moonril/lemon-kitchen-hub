import { Link } from 'react-router-dom';
import { useRecipeStore } from '@/store/recipe-store';
import { Search, LogIn, LogOut, ChefHat, Sun, Moon } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/hooks/use-theme';

export function Header({ showSearch = true }: { showSearch?: boolean }) {
  const { isAuthenticated, logout, searchQuery, setSearch } = useRecipeStore();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container flex items-center justify-between gap-4 py-4">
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
              placeholder="Search recipes, ingredients…"
              value={searchQuery}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full border-b-2 border-border bg-transparent pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        )}

        <nav className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5" aria-label="Toggle theme">
            <Sun className="h-3.5 w-3.5 text-muted-foreground" />
            <Switch
              checked={isDark}
              onCheckedChange={toggleTheme}
              aria-label="Toggle dark mode"
            />
            <Moon className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          {isAuthenticated && (
            <Link
              to="/admin"
              className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              Admin
            </Link>
          )}
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              Out
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              <LogIn className="h-3.5 w-3.5" />
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
