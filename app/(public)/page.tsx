'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search, MapPin, Briefcase, TrendingUp, Users, Star,
  ArrowRight, CheckCircle2, Zap, Building2, Globe2, Shield,
  Code2, Palette, Package, BarChart3, DollarSign, Server,
  ChevronRight, Play, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { JOBS, COMPANIES, TESTIMONIALS, STATS, CATEGORIES } from '@/lib/data/mock-data';
import { formatSalary, timeAgo } from '@/lib/utils';

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Engineering: Code2,
  Design: Palette,
  Product: Package,
  Marketing: TrendingUp,
  'Data & Analytics': BarChart3,
  Sales: DollarSign,
  DevOps: Server,
  Finance: Briefcase,
};

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Create Your Profile',
    desc: 'Build a stunning profile that showcases your skills, experience, and projects in minutes.',
    icon: Users,
    color: '#6366F1',
  },
  {
    step: '02',
    title: 'Discover Opportunities',
    desc: 'Browse thousands of curated jobs from top companies. Advanced filters help you find your perfect match.',
    icon: Search,
    color: '#8B5CF6',
  },
  {
    step: '03',
    title: 'Apply with Confidence',
    desc: 'One-click applications with your profile. Track your application status in real-time.',
    icon: Briefcase,
    color: '#3B82F6',
  },
  {
    step: '04',
    title: 'Land Your Dream Role',
    desc: 'Get notified instantly when companies respond. Schedule interviews and negotiate offers seamlessly.',
    icon: Sparkles,
    color: '#10B981',
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const featuredJobs = JOBS.filter(j => j.featured).slice(0, 4);
  const featuredCompanies = COMPANIES.filter(c => c.featured).slice(0, 6);

  return (
    <div className="bg-mesh">
      {/* ============================================================
          HERO SECTION
      ============================================================ */}
      <section className="relative overflow-hidden pt-8 pb-24 lg:pt-16 lg:pb-32">
        {/* Background glow orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.4) 0%, transparent 70%)' }} />
          <div className="absolute -top-20 right-0 w-96 h-96 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Hero badge */}
          <div className="flex justify-center mb-6">
            <div className="section-tag animate-fade-in">
              <Sparkles className="w-3 h-3" />
              50,000+ Jobs from 2,800+ Companies
            </div>
          </div>

          {/* Hero heading */}
          <div className="text-center max-w-5xl mx-auto mb-8">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold tracking-tight leading-[1.08] mb-6 animate-slide-up">
              Find Your Next
              <span className="block text-gradient">Dream Career</span>
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Connect with top companies building the future. Discover thousands of curated opportunities
              matched to your skills and ambitions.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto mb-10">
            <div className="glass-card p-2 flex flex-col sm:flex-row gap-2 shadow-glow">
              <div className="flex-1 flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3">
                <Search className="w-4 h-4 text-text-muted flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Job title, skills, or company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
                />
              </div>
              <div className="flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3 sm:w-48">
                <MapPin className="w-4 h-4 text-text-muted flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Location"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
                />
              </div>
              <Link
                href={`/jobs?q=${encodeURIComponent(searchQuery)}&location=${encodeURIComponent(searchLocation)}`}
              >
                <Button size="lg" className="w-full sm:w-auto whitespace-nowrap">
                  <Search className="w-4 h-4" />
                  Search Jobs
                </Button>
              </Link>
            </div>

            {/* Popular searches */}
            <div className="flex flex-wrap items-center gap-2 mt-3 justify-center">
              <span className="text-xs text-text-muted">Popular:</span>
              {['Senior Engineer', 'Remote', 'Product Designer', 'Data Scientist', 'DevOps'].map(term => (
                <Link key={term} href={`/jobs?q=${encodeURIComponent(term)}`}>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-bg-elevated border border-border-default text-text-secondary hover:text-text-primary hover:border-border-strong transition-all cursor-pointer">
                    {term}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap justify-center gap-8 sm:gap-16">
            {[
              { label: 'Jobs Available', value: STATS.jobs },
              { label: 'Companies', value: STATS.companies },
              { label: 'Candidates', value: STATS.candidates },
              { label: 'Placements Made', value: STATS.placements },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-display font-bold gradient-text">{stat.value}</div>
                <div className="text-xs text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          FEATURED JOBS
      ============================================================ */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="section-tag mb-3">
              <TrendingUp className="w-3 h-3" />
              Featured Jobs
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              Curated for You
            </h2>
            <p className="text-text-secondary mt-2">Top opportunities from the best companies</p>
          </div>
          <Link href="/jobs">
            <Button variant="ghost" className="hidden sm:flex items-center gap-1">
              View all jobs <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {featuredJobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`}>
              <div className="glass-card-hover p-5 group h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-bg-elevated border border-border-default flex items-center justify-center overflow-hidden flex-shrink-0">
                    <Image
                      src={job.company.logo}
                      alt={job.company.name}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-text-primary group-hover:text-brand-indigo transition-colors text-sm sm:text-base">
                          {job.title}
                        </h3>
                        <p className="text-sm text-text-muted">{job.company.name}</p>
                      </div>
                      <div className="flex gap-1.5 flex-shrink-0">
                        {job.urgent && <Badge variant="error" size="sm" dot>Urgent</Badge>}
                        {job.remote && <Badge variant="success" size="sm">Remote</Badge>}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted mb-4">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                  <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{job.type}</span>
                  <span className="flex items-center gap-1 text-success font-medium">
                    ${formatSalary(job.salaryMin, job.salaryMax)}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {job.skills.slice(0, 4).map(skill => (
                    <Badge key={skill} variant="ghost" size="sm">{skill}</Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-muted">{timeAgo(job.postedAt)}</span>
                  <span className="text-xs text-text-muted">{job.applicants} applicants</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link href="/jobs">
            <Button variant="secondary">View all jobs <ArrowRight className="w-4 h-4" /></Button>
          </Link>
        </div>
      </section>

      {/* ============================================================
          JOB CATEGORIES
      ============================================================ */}
      <section className="py-20 bg-bg-surface/30 border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-tag mb-3 mx-auto w-fit">
              <Globe2 className="w-3 h-3" />
              Categories
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-3">
              Explore by Category
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Browse opportunities across every discipline. From engineering to design, find your field.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.name] || Briefcase;
              return (
                <Link key={cat.name} href={`/jobs?category=${encodeURIComponent(cat.name)}`}>
                  <div className="glass-card-hover p-5 text-center group">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110"
                      style={{ background: `${cat.color}20`, border: `1px solid ${cat.color}30` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: cat.color }} />
                    </div>
                    <h3 className="text-sm font-semibold text-text-primary mb-1">{cat.name}</h3>
                    <p className="text-xs text-text-muted">{cat.count.toLocaleString()} jobs</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          TOP COMPANIES
      ============================================================ */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="section-tag mb-3">
              <Building2 className="w-3 h-3" />
              Top Companies
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">
              World-Class Employers
            </h2>
            <p className="text-text-secondary mt-2">Join teams building what's next</p>
          </div>
          <Link href="/companies">
            <Button variant="ghost" className="hidden sm:flex items-center gap-1">
              All companies <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredCompanies.map((company) => (
            <Link key={company.id} href={`/companies/${company.id}`}>
              <div className="glass-card-hover p-5 group h-full">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                    <Image src={company.logo} alt={company.name} width={48} height={48} className="w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-semibold text-text-primary group-hover:text-brand-indigo transition-colors">
                        {company.name}
                      </h3>
                      {company.verified && (
                        <Shield className="w-3.5 h-3.5 text-brand-indigo flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-text-muted">{company.industry}</p>
                  </div>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-4">
                  {company.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {company.benefits.slice(0, 3).map(b => (
                    <Badge key={b} variant="ghost" size="sm">{b}</Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                    <span className="text-sm font-medium text-text-primary">{company.rating}</span>
                    <span className="text-xs text-text-muted">({company.reviewCount})</span>
                  </div>
                  <Badge variant="primary" size="sm">{company.openPositions} openings</Badge>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================
          HOW IT WORKS
      ============================================================ */}
      <section className="py-20 bg-bg-surface/30 border-y border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-tag mb-3 mx-auto w-fit">
              <Zap className="w-3 h-3" />
              How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-3">
              Your Path to the Perfect Role
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              From creating your profile to landing your dream job — we've built the fastest path forward.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.step} className="relative">
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-border-strong to-transparent z-10 -mr-6" />
                  )}
                  <div className="glass-card p-6 h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: `${step.color}20`, border: `1px solid ${step.color}30` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: step.color }} />
                      </div>
                      <span className="text-xs font-mono text-text-muted">{step.step}</span>
                    </div>
                    <h3 className="font-semibold text-text-primary mb-2">{step.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
      ============================================================ */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="section-tag mb-3 mx-auto w-fit">
            <Star className="w-3 h-3" />
            Testimonials
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-3">
            Loved by Thousands
          </h2>
          <p className="text-text-secondary">Hear from candidates and recruiters who found their match</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="glass-card p-6 flex flex-col gap-4">
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-warning fill-warning" />
                ))}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed flex-1">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-full"
                />
                <div>
                  <p className="text-sm font-medium text-text-primary">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          CTA SECTION
      ============================================================ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-card p-10 sm:p-16 text-center overflow-hidden glow-indigo">
            {/* Background decoration */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)' }} />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)' }} />
            </div>

            <div className="relative z-10">
              <div className="section-tag mb-4 mx-auto w-fit">
                <Sparkles className="w-3 h-3" />
                Get Started Today
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-bold mb-4">
                Ready to Find Your
                <span className="block text-gradient">Next Chapter?</span>
              </h2>
              <p className="text-text-secondary text-lg mb-8 max-w-lg mx-auto">
                Join 1.2 million professionals who have found their dream roles through Aether Jobs.
                It's free to get started.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto">
                    Create Free Account
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/jobs">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                    Browse Jobs
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
                {['No credit card required', 'Free forever plan', '5-min setup'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-sm text-text-muted">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
