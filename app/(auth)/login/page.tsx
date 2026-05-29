'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from 'sonner';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Please fill in all fields'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    // Demo: set role based on email
    const role = email.includes('recruiter') ? 'recruiter' : 'candidate';
    localStorage.setItem('aether_role', role);
    toast.success(`Welcome back! Logging you in as ${role}...`);
    router.push(role === 'recruiter' ? '/recruiter/dashboard' : '/candidate/dashboard');
  };

  const demoLogin = (role: 'candidate' | 'recruiter') => {
    setEmail(role === 'recruiter' ? 'recruiter@company.com' : 'alex@example.com');
    setPassword('password123');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold text-text-primary mb-1">Welcome back</h1>
        <p className="text-text-secondary text-sm">Sign in to continue to Aether Jobs</p>
      </div>

      {/* Demo Quick Access */}
      <div className="glass-card p-4 mb-6">
        <p className="text-xs text-text-muted mb-3 font-medium">Quick demo access:</p>
        <div className="flex gap-2">
          <button
            onClick={() => demoLogin('candidate')}
            className="flex-1 py-2 px-3 rounded-xl text-xs font-medium bg-bg-elevated border border-border-default text-text-secondary hover:text-text-primary hover:border-brand-indigo/40 transition-all"
          >
            👤 Candidate Demo
          </button>
          <button
            onClick={() => demoLogin('recruiter')}
            className="flex-1 py-2 px-3 rounded-xl text-xs font-medium bg-bg-elevated border border-border-default text-text-secondary hover:text-text-primary hover:border-brand-indigo/40 transition-all"
          >
            🏢 Recruiter Demo
          </button>
        </div>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <Input
          label="Email address"
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          icon={<Mail className="w-4 h-4" />}
          required
        />
        <div>
          <Input
            label="Password"
            id="password"
            type={showPass ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            icon={<Lock className="w-4 h-4" />}
            suffix={
              <button type="button" onClick={() => setShowPass(!showPass)} className="hover:text-text-primary transition-colors">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            }
            required
          />
          <div className="flex justify-end mt-1.5">
            <Link href="/forgot-password" className="text-xs text-brand-indigo hover:text-brand-violet transition-colors">
              Forgot password?
            </Link>
          </div>
        </div>

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Sign In
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-text-muted">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-brand-indigo hover:text-brand-violet transition-colors font-medium">
            Create one free
          </Link>
        </p>
      </div>
    </div>
  );
}
