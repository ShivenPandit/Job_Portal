import Link from 'next/link';
import { Zap, CheckCircle2, TrendingUp, Shield, Users } from 'lucide-react';

const BENEFITS = [
  { icon: TrendingUp, text: 'Access 50,000+ curated job listings' },
  { icon: Users, text: 'Connect with 2,800+ top companies' },
  { icon: CheckCircle2, text: 'Track applications in real-time' },
  { icon: Shield, text: 'Your data is always private and secure' },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex flex-col w-[480px] flex-shrink-0 relative overflow-hidden p-12"
        style={{
          background: 'linear-gradient(135deg, #0E0E1A 0%, #141430 50%, #0A0A20 100%)',
        }}>
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.5) 0%, transparent 70%)' }} />
          <div className="absolute bottom-1/4 right-0 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 flex flex-col h-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group mb-auto">
            <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center shadow-glow">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-text-primary">
              Aether <span className="gradient-text-brand">Jobs</span>
            </span>
          </Link>

          {/* Main message */}
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold mb-3 leading-tight">
              Your Next
              <span className="block text-gradient">Career Awaits</span>
            </h2>
            <p className="text-text-secondary leading-relaxed">
              Join over 1.2 million professionals who found their dream roles through Aether Jobs.
            </p>
          </div>

          {/* Benefits */}
          <div className="space-y-4 mb-12">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-indigo/15 border border-brand-indigo/20 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-brand-indigo" />
                </div>
                <p className="text-sm text-text-secondary">{text}</p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="glass-card p-5">
            <p className="text-sm text-text-secondary italic mb-3">
              &ldquo;Found my dream engineering role at Vercel within 2 weeks of creating my profile. The platform is stunning.&rdquo;
            </p>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-brand flex items-center justify-center text-xs text-white font-bold">P</div>
              <div>
                <p className="text-xs font-medium text-text-primary">Priya Sharma</p>
                <p className="text-xs text-text-muted">Engineer @ Vercel</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-bg-base">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg">Aether <span className="gradient-text-brand">Jobs</span></span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
