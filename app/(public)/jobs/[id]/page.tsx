'use client';

import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  MapPin, Briefcase, Clock, Users, Globe2, CheckCircle2,
  BookmarkPlus, Share2, ArrowLeft, Building2, Star, Shield,
  ChevronRight, ExternalLink, DollarSign, Calendar, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { JOBS } from '@/lib/data/mock-data';
import { formatSalary, timeAgo, formatDate } from '@/lib/utils';
import { toast } from 'sonner';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = JOBS.find(j => j.id === params.id);
  const [saved, setSaved] = useState(false);
  const [applied, setApplied] = useState(false);

  if (!job) notFound();

  const relatedJobs = JOBS.filter(j => j.id !== job.id && (j.category === job.category || j.company.id === job.company.id)).slice(0, 3);

  const handleApply = () => {
    setApplied(true);
    toast.success('Application submitted!', {
      description: `Your application to ${job.company.name} has been sent.`,
    });
  };

  const handleSave = () => {
    setSaved(!saved);
    toast.success(saved ? 'Job removed from saved' : 'Job saved to your list');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Jobs
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Job Header */}
          <div className="glass-card p-6">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-16 h-16 rounded-2xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                <Image src={job.company.logo} alt={job.company.name} width={64} height={64} className="w-full h-full" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-display font-bold text-text-primary mb-1">
                      {job.title}
                    </h1>
                    <Link href={`/companies/${job.company.id}`} className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-indigo transition-colors">
                      <Building2 className="w-3.5 h-3.5" />
                      {job.company.name}
                      {job.company.verified && <Shield className="w-3 h-3 text-brand-indigo" />}
                    </Link>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {job.urgent && <Badge variant="error" dot>Urgent</Badge>}
                    {job.featured && <Badge variant="primary" dot>Featured</Badge>}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-border-subtle mb-5">
              {[
                { icon: MapPin, label: 'Location', value: job.location },
                { icon: Briefcase, label: 'Type', value: job.type },
                { icon: DollarSign, label: 'Salary', value: `$${formatSalary(job.salaryMin, job.salaryMax)}` },
                { icon: Clock, label: 'Posted', value: timeAgo(job.postedAt) },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <p className="text-xs text-text-muted mb-1">{label}</p>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-text-primary">
                    <Icon className="w-3.5 h-3.5 text-brand-indigo" />
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {job.skills.map(skill => (
                <Badge key={skill} variant="ghost">{skill}</Badge>
              ))}
            </div>
          </div>

          {/* Job Description */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-bold mb-4">About the Role</h2>
            <p className="text-text-secondary leading-relaxed">{job.description}</p>
          </div>

          {/* Responsibilities */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-bold mb-4">Responsibilities</h2>
            <ul className="space-y-3">
              {job.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-text-secondary leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-bold mb-4">Requirements</h2>
            <ul className="space-y-3">
              {job.requirements.map((r, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-indigo mt-2 flex-shrink-0" />
                  <span className="text-sm text-text-secondary leading-relaxed">{r}</span>
                </li>
              ))}
            </ul>
            {job.niceToHave.length > 0 && (
              <>
                <h3 className="text-sm font-semibold text-text-primary mt-5 mb-3">Nice to Have</h3>
                <ul className="space-y-2">
                  {job.niceToHave.map((r, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-text-muted mt-2 flex-shrink-0" />
                      <span className="text-sm text-text-muted leading-relaxed">{r}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {/* Benefits */}
          <div className="glass-card p-6">
            <h2 className="text-lg font-display font-bold mb-4">Benefits & Perks</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {job.benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-bg-elevated border border-border-default">
                  <Zap className="w-4 h-4 text-brand-indigo flex-shrink-0" />
                  <span className="text-sm text-text-secondary">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Similar Jobs */}
          {relatedJobs.length > 0 && (
            <div>
              <h2 className="text-lg font-display font-bold mb-4">Similar Jobs</h2>
              <div className="space-y-3">
                {relatedJobs.map(rj => (
                  <Link key={rj.id} href={`/jobs/${rj.id}`}>
                    <div className="glass-card-hover p-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                        <Image src={rj.company.logo} alt={rj.company.name} width={40} height={40} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-text-primary">{rj.title}</h4>
                        <p className="text-xs text-text-muted">{rj.company.name} · ${formatSalary(rj.salaryMin, rj.salaryMax)}</p>
                      </div>
                      <Badge variant="ghost" size="sm">{rj.type}</Badge>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            {/* Apply Card */}
            <div className="glass-card p-6 glow-indigo">
              <div className="text-center mb-5">
                <div className="text-2xl font-display font-bold text-text-primary mb-1">
                  ${formatSalary(job.salaryMin, job.salaryMax)}
                </div>
                <p className="text-xs text-text-muted">Annual compensation</p>
              </div>

              {applied ? (
                <div className="flex flex-col items-center gap-3 py-3">
                  <div className="w-12 h-12 rounded-full bg-success/15 border border-success/20 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-success" />
                  </div>
                  <p className="text-sm font-medium text-text-primary">Application Submitted!</p>
                  <Link href="/candidate/applications">
                    <Button variant="ghost" size="sm">Track Application</Button>
                  </Link>
                </div>
              ) : (
                <Button onClick={handleApply} className="w-full mb-3" size="lg">
                  Apply Now
                </Button>
              )}

              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium border transition-all ${
                    saved
                      ? 'border-brand-indigo/40 text-brand-indigo bg-brand-indigo/10'
                      : 'border-border-default text-text-secondary hover:border-border-strong hover:text-text-primary'
                  }`}
                >
                  <BookmarkPlus className="w-4 h-4" />
                  {saved ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={handleShare}
                  className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium border border-border-default text-text-secondary hover:border-border-strong hover:text-text-primary transition-all"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>

              <div className="mt-4 pt-4 border-t border-border-subtle space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">Deadline</span>
                  <span className="text-text-secondary font-medium flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(job.deadline)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">Applicants</span>
                  <span className="text-text-secondary font-medium flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {job.applicants}
                  </span>
                </div>
              </div>
            </div>

            {/* Company Card */}
            <div className="glass-card p-5">
              <h3 className="text-sm font-semibold text-text-primary mb-4">About the Company</h3>
              <div className="flex items-center gap-3 mb-3">
                <Image src={job.company.logo} alt={job.company.name} width={40} height={40} className="rounded-xl" />
                <div>
                  <p className="text-sm font-medium text-text-primary">{job.company.name}</p>
                  <p className="text-xs text-text-muted">{job.company.industry}</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                {[
                  { label: 'Size', value: `${job.company.size} employees` },
                  { label: 'Founded', value: job.company.founded },
                  { label: 'Location', value: job.company.location },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-xs">
                    <span className="text-text-muted">{label}</span>
                    <span className="text-text-secondary">{value}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1.5 mb-4">
                <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                <span className="text-sm font-medium text-text-primary">{job.company.rating}</span>
                <span className="text-xs text-text-muted">({job.company.reviewCount} reviews)</span>
              </div>
              <Link href={`/companies/${job.company.id}`}>
                <Button variant="secondary" size="sm" className="w-full">
                  View Company
                  <ExternalLink className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
