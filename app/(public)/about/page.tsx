import { Zap, Users, Target, Globe2, Heart, Award, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const TEAM = [
  { name: 'Sofia Williams', role: 'CEO & Co-founder', avatar: 'https://ui-avatars.com/api/?name=Sofia+Williams&background=6366F1&color=fff&size=128&bold=true' },
  { name: 'Daniel Park', role: 'CTO & Co-founder', avatar: 'https://ui-avatars.com/api/?name=Daniel+Park&background=8B5CF6&color=fff&size=128&bold=true' },
  { name: 'Aria Chen', role: 'Head of Design', avatar: 'https://ui-avatars.com/api/?name=Aria+Chen&background=3B82F6&color=fff&size=128&bold=true' },
  { name: 'Marcus Johnson', role: 'Head of Growth', avatar: 'https://ui-avatars.com/api/?name=Marcus+Johnson&background=10B981&color=fff&size=128&bold=true' },
];

const VALUES = [
  { icon: Heart, title: 'Candidate First', desc: 'Every decision we make starts with how it impacts job seekers.' },
  { icon: Target, title: 'Quality over Quantity', desc: 'We curate opportunities rather than flooding you with irrelevant listings.' },
  { icon: Globe2, title: 'Global & Inclusive', desc: 'Everyone deserves access to their dream career, regardless of background.' },
  { icon: Award, title: 'Excellence Always', desc: 'We hold ourselves to the highest standards in everything we build.' },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20 mb-4">
          <Zap className="w-3 h-3" />
          Our Story
        </div>
        <h1 className="text-4xl sm:text-5xl font-display font-bold mb-4">
          We&apos;re Building the
          <span className="block text-gradient">Future of Hiring</span>
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
          Aether Jobs was founded in 2023 with a simple mission: make the job search experience not just functional, but genuinely enjoyable. We believe finding a great career should be as exciting as building one.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
        {[
          { value: '50K+', label: 'Jobs Listed', color: '#6366F1' },
          { value: '2.8K+', label: 'Companies', color: '#8B5CF6' },
          { value: '1.2M+', label: 'Candidates', color: '#3B82F6' },
          { value: '120K+', label: 'Placements', color: '#10B981' },
        ].map(s => (
          <div key={s.label} className="glass-card p-6 text-center">
            <div className="text-3xl font-display font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm text-text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Mission */}
      <div className="glass-card p-8 sm:p-12 mb-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-display font-bold mb-4">Our Mission</h2>
        <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
          To eliminate friction from the hiring process — connecting the right people with the right opportunities through a platform that respects everyone&apos;s time and celebrates human potential.
        </p>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-2xl font-display font-bold text-center mb-8">Our Values</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {VALUES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-indigo/15 border border-brand-indigo/20 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-brand-indigo" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary mb-1">{title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-16">
        <h2 className="text-2xl font-display font-bold text-center mb-8">Meet the Team</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEAM.map(member => (
            <div key={member.name} className="glass-card p-5 text-center">
              <Image
                src={member.avatar}
                alt={member.name}
                width={64}
                height={64}
                className="w-16 h-16 rounded-2xl mx-auto mb-3"
              />
              <p className="font-semibold text-text-primary text-sm">{member.name}</p>
              <p className="text-xs text-text-muted">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="glass-card p-10 text-center glow-indigo">
        <h2 className="text-2xl font-display font-bold mb-3">Join the Journey</h2>
        <p className="text-text-secondary mb-6">Be part of a community transforming how the world works.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register"><Button size="lg">Get Started Free</Button></Link>
          <Link href="/contact"><Button size="lg" variant="secondary">Talk to Us</Button></Link>
        </div>
      </div>
    </div>
  );
}
