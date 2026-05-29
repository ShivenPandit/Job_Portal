import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  MapPin, Users, Globe2, Star, Shield, Briefcase, ExternalLink,
  MessageCircle, GitBranch, Building2, Calendar, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { COMPANIES, JOBS } from '@/lib/data/mock-data';
import { formatSalary, timeAgo } from '@/lib/utils';

export default function CompanyProfilePage({ params }: { params: { id: string } }) {
  const company = COMPANIES.find(c => c.id === params.id);
  if (!company) notFound();

  const companyJobs = JOBS.filter(j => j.company.id === company.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Cover & Header */}
      <div className="glass-card overflow-hidden mb-6">
        <div className="relative h-48 sm:h-64 bg-gradient-brand">
          <Image src={company.coverImage} alt={company.name} fill className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-surface/80 to-transparent" />
        </div>
        <div className="p-6 -mt-12 relative">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div className="w-20 h-20 rounded-2xl bg-bg-elevated border-2 border-border-default overflow-hidden">
              <Image src={company.logo} alt={company.name} width={80} height={80} className="w-full h-full" />
            </div>
            <div className="flex gap-2 mb-2">
              {company.socialLinks.twitter && (
                <a href={company.socialLinks.twitter} className="w-8 h-8 rounded-lg bg-bg-elevated border border-border-default flex items-center justify-center text-text-muted hover:text-text-primary transition-all">
                  <MessageCircle className="w-3.5 h-3.5" />
                </a>
              )}
              {company.socialLinks.linkedin && (
                <a href={company.socialLinks.linkedin} className="w-8 h-8 rounded-lg bg-bg-elevated border border-border-default flex items-center justify-center text-text-muted hover:text-text-primary transition-all">
                  <Globe2 className="w-3.5 h-3.5" />
                </a>
              )}
              {company.socialLinks.github && (
                <a href={company.socialLinks.github} className="w-8 h-8 rounded-lg bg-bg-elevated border border-border-default flex items-center justify-center text-text-muted hover:text-text-primary transition-all">
                  <GitBranch className="w-3.5 h-3.5" />
                </a>
              )}
              <a href={company.website} className="w-8 h-8 rounded-lg bg-bg-elevated border border-border-default flex items-center justify-center text-text-muted hover:text-text-primary transition-all">
                <Globe2 className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-display font-bold">{company.name}</h1>
                {company.verified && <Shield className="w-5 h-5 text-brand-indigo" />}
              </div>
              <p className="text-text-secondary mb-3">{company.industry}</p>
              <div className="flex flex-wrap gap-4 text-sm text-text-muted">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{company.location}</span>
                <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{company.size} employees</span>
                <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />Founded {company.founded}</span>
                <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-warning fill-warning" />{company.rating} ({company.reviewCount} reviews)</span>
              </div>
            </div>
            <a href={company.website} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary">
                Visit Website <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-bold mb-3">About</h2>
            <p className="text-text-secondary leading-relaxed mb-4">{company.description}</p>
            <h3 className="text-sm font-semibold text-text-primary mb-2">Culture</h3>
            <p className="text-text-secondary leading-relaxed">{company.culture}</p>
          </div>

          {/* Benefits */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-bold mb-4">Benefits & Perks</h2>
            <div className="grid sm:grid-cols-2 gap-2">
              {company.benefits.map(b => (
                <div key={b} className="flex items-center gap-2 p-2.5 rounded-xl bg-bg-elevated border border-border-default">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Open Positions */}
          <div>
            <h2 className="text-lg font-display font-bold mb-4">{companyJobs.length} Open Positions</h2>
            {companyJobs.length === 0 ? (
              <div className="glass-card p-10 text-center">
                <Briefcase className="w-10 h-10 text-text-muted mx-auto mb-3 opacity-50" />
                <p className="text-text-muted">No open positions right now</p>
              </div>
            ) : (
              <div className="space-y-3">
                {companyJobs.map(job => (
                  <Link key={job.id} href={`/jobs/${job.id}`}>
                    <div className="glass-card-hover p-4 flex items-center gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-text-primary">{job.title}</h3>
                        <p className="text-xs text-text-muted mt-0.5">{job.location} · {timeAgo(job.postedAt)}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="text-sm font-medium text-success">${formatSalary(job.salaryMin, job.salaryMax)}</span>
                        <Badge variant="ghost" size="sm">{job.type}</Badge>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-text-primary mb-4">Quick Stats</h3>
            <div className="space-y-3">
              {[
                { label: 'Open Positions', value: company.openPositions, color: 'text-brand-indigo' },
                { label: 'Company Rating', value: `${company.rating}/5.0`, color: 'text-warning' },
                { label: 'Reviews', value: company.reviewCount, color: 'text-text-primary' },
                { label: 'Company Size', value: `${company.size} people`, color: 'text-text-primary' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="text-text-muted">{label}</span>
                  <span className={`font-semibold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
