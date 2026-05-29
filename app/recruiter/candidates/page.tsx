'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Filter, Star, MapPin, Briefcase, ArrowRight, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { APPLICATIONS } from '@/lib/data/mock-data';
import { formatSalary } from '@/lib/utils';

export default function CandidatesListPage() {
  const [search, setSearch] = useState('');

  const candidates = APPLICATIONS.map(a => a.candidate).filter((c, i, arr) => arr.findIndex(x => x.id === c.id) === i);
  const filtered = candidates.filter(c =>
    !search || `${c.firstName} ${c.lastName} ${c.headline}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold mb-1">Candidates</h1>
        <p className="text-text-secondary text-sm">{filtered.length} candidates in your pipeline</p>
      </div>

      <div className="glass-card p-2 max-w-sm">
        <div className="flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search candidates..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map(candidate => (
          <Link key={candidate.id} href={`/recruiter/candidates/${candidate.id}`}>
            <div className="glass-card-hover p-5 group h-full">
              <div className="flex items-start gap-4 mb-4">
                <Image src={candidate.avatar} alt={candidate.firstName} width={48} height={48} className="rounded-2xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-text-primary group-hover:text-brand-indigo transition-colors">
                    {candidate.firstName} {candidate.lastName}
                  </h3>
                  <p className="text-xs text-text-muted truncate">{candidate.headline}</p>
                </div>
                {candidate.isOpenToWork && <Badge variant="success" size="sm" dot>Open</Badge>}
              </div>

              <p className="text-xs text-text-secondary line-clamp-2 mb-3">{candidate.bio}</p>

              <div className="flex flex-wrap gap-1.5 mb-3">
                {candidate.skills.slice(0, 4).map(s => <Badge key={s} variant="ghost" size="sm">{s}</Badge>)}
              </div>

              <div className="flex items-center justify-between text-xs text-text-muted">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{candidate.location}</span>
                <span className="text-success">${Math.floor(candidate.expectedSalaryMin / 1000)}k–{Math.floor(candidate.expectedSalaryMax / 1000)}k</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
