import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { useRecipeStore } from '@/store/recipe-store';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

type Mode = 'signin' | 'signup';

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useRecipeStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email and password required.');
      return;
    }

    if (mode === 'signup') {
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      setLoading(true);
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/admin` },
      });
      setLoading(false);
      if (signUpError) {
        setError(signUpError.message);
        return;
      }
      toast.success('Account created. Check your email to confirm.');
      setMode('signin');
      return;
    }

    // Sign in: try Supabase first, fall back to legacy mock admin
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (!signInError) {
      toast.success('Welcome back, chef.');
      navigate('/admin');
      return;
    }

    if (login(email, password)) {
      toast.success('Welcome back, chef.');
      navigate('/admin');
      return;
    }

    setError('Invalid credentials.');
  };

  const isSignup = mode === 'signup';

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header showSearch={false} />
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="w-full max-w-sm px-6"
        >
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground text-center">
            {isSignup ? 'Create account' : 'Login'}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground text-center">
            {isSignup ? 'Join the kitchen.' : 'admin@lemons.co / lemons123'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border-b-2 border-border bg-transparent py-2 text-foreground focus:border-primary focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full border-b-2 border-border bg-transparent py-2 text-foreground focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-foreground py-3 text-xs font-mono uppercase tracking-widest text-background hover:bg-foreground/90 transition-colors active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? 'Please wait…' : isSignup ? 'Sign Up' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setMode(isSignup ? 'signin' : 'signup');
                setError('');
              }}
              className="text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              {isSignup ? 'Have an account? Sign in' : "New here? Create an account"}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
