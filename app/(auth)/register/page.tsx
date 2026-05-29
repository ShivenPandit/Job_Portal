'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, User, Building2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type Role = 'candidate' | 'recruiter';

export default function RegisterPage() {
  const [role, setRole] = useState<Role>('candidate');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !email || !password) { toast.error('Please fill in all required fields'); return; }
    if (password.length < 8) { toast.error('Password must be at least 8 characters'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    localStorage.setItem('aether_role', role);
    toast.success('Account created successfully! Welcome to Aether Jobs!');
    router.push(role === 'recruiter' ? '/recruiter/dashboard' : '/candidate/dashboard');
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-text-primary mb-1">Create your account</h1>
        <p className="text-text-secondary text-sm">Join 1.2M+ professionals on Aether Jobs</p>
      </div>

      {/* Role Toggle */}
      <div className="glass-card p-1.5 flex gap-1.5 mb-6">
        {(['candidate', 'recruiter'] as Role[]).map(r => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all',
              role === r
                ? 'bg-gradient-brand text-white shadow-glow-sm'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {r === 'candidate' ? <User className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
            {r === 'candidate' ? 'Job Seeker' : 'Recruiter'}
          </button>
        ))}
      </div>

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="First Name"
            id="firstName"
            placeholder="Alex"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            required
          />
          <Input
            label="Last Name"
            id="lastName"
            placeholder="Morgan"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
          />
        </div>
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
        <Input
          label="Password"
          id="password"
          type={showPass ? 'text' : 'password'}
          placeholder="At least 8 characters"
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

        {/* Password strength */}
        {password && (
          <div className="space-y-1.5">
            <div className="flex gap-1">
              {[1,2,3,4].map(i => (
                <div key={i} className={cn('h-1 flex-1 rounded-full transition-all', {
                  'bg-error': password.length >= i * 2 && password.length < 6,
                  'bg-warning': password.length >= 6 && password.length < 10 && i <= 2,
                  'bg-success': password.length >= 10 && i <= 3,
                  'bg-brand-indigo': password.length >= 12,
                  'bg-border-strong': password.length < i * 2,
                })} />
              ))}
            </div>
          </div>
        )}

        <div className="flex items-start gap-2 text-xs text-text-muted">
          <CheckCircle2 className="w-3.5 h-3.5 text-success mt-0.5 flex-shrink-0" />
          <span>By creating an account, you agree to our <a href="#" className="text-brand-indigo">Terms of Service</a> and <a href="#" className="text-brand-indigo">Privacy Policy</a>.</span>
        </div>

        <Button type="submit" className="w-full" size="lg" loading={loading}>
          Create {role === 'recruiter' ? 'Recruiter' : 'Candidate'} Account
          <ArrowRight className="w-4 h-4" />
        </Button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-text-muted">
          Already have an account?{' '}
          <Link href="/login" className="text-brand-indigo hover:text-brand-violet transition-colors font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
