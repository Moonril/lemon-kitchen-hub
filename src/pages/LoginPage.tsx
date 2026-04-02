import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { useRecipeStore } from '@/store/recipe-store';
import { toast } from 'sonner';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useRecipeStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Email and password required.');
      return;
    }
    const success = login(email, password);
    if (success) {
      toast.success('Welcome back, chef.');
      navigate('/admin');
    } else {
      setError('Invalid credentials. Try admin@lemons.co / lemons123');
    }
  };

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
          Login
        </h1>
        <p className="mt-2 text-sm text-muted-foreground text-center">
          admin@lemons.co / lemons123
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

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-foreground py-3 text-xs font-mono uppercase tracking-widest text-background hover:bg-foreground/90 transition-colors active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>
      </motion.div>
      </div>
    </div>
  );
}
