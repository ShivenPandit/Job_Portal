import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { JOBS } from '@/lib/data/mock-data';
import Image from 'next/image';
import { formatSalary, timeAgo } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { MapPin, Clock, BookmarkX } from 'lucide-react';

// Simulate saved jobs as first 5 jobs
const SAVED_JOBS = JOBS.slice(0, 5);

export default function SavedJobsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold mb-1">Saved Jobs</h1>
        <p className="text-text-secondary text-sm">{SAVED_JOBS.length} jobs saved</p>
      </div>

      {SAVED_JOBS.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <Briefcase className="w-10 h-10 text-text-muted mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No saved jobs</h3>
          <p className="text-text-muted mb-4">Bookmark jobs you&apos;re interested in to view them here.</p>
          <Link href="/candidate/jobs"><Button>Browse Jobs</Button></Link>
        </div>
      ) : (
        <div className="space-y-4">
          {SAVED_JOBS.map(job => (
            <div key={job.id} className="glass-card p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-bg-elevated border border-border-default overflow-hidden flex-shrink-0">
                <Image src={job.company.logo} alt={job.company.name} width={48} height={48} />
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/jobs/${job.id}`}>
                  <h3 className="font-semibold text-text-primary hover:text-brand-indigo transition-colors">{job.title}</h3>
                </Link>
                <p className="text-sm text-text-muted mb-2">{job.company.name}</p>
                <div className="flex flex-wrap gap-3 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                  <span className="text-success font-medium">${formatSalary(job.salaryMin, job.salaryMax)}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{timeAgo(job.postedAt)}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {job.skills.slice(0, 4).map(s => <Badge key={s} variant="ghost" size="sm">{s}</Badge>)}
                </div>
              </div>
              <div className="flex flex-col gap-2 flex-shrink-0">
                <Link href={`/jobs/${job.id}`}><Button size="sm">Apply</Button></Link>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-error hover:bg-error/10 border border-error/20 transition-all">
                  <BookmarkX className="w-3.5 h-3.5" />Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
