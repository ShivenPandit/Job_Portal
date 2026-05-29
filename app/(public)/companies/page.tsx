'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Building2, MapPin, Users, Star, Shield, Briefcase, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { COMPANIES } from '@/lib/data/mock-data';

export default function CompaniesPage() {
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('');

  const industries = [...new Set(COMPANIES.map(c => c.industry))];

  const filtered = COMPANIES.filter(c => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.industry.toLowerCase().includes(search.toLowerCase());
    const matchIndustry = !industry || c.industry === industry;
    return matchSearch && matchIndustry;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-display font-bold mb-3">
          Top Companies Hiring Now
        </h1>
        <p className="text-text-secondary max-w-lg mx-auto">
          Discover world-class companies building the future and explore their open roles.
        </p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <div className="flex-1 glass-card p-2">
          <div className="flex items-center gap-3 bg-bg-elevated rounded-xl px-4 py-3">
            <Search className="w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search companies..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
            />
          </div>
        </div>
        <select
          value={industry}
          onChange={e => setIndustry(e.target.value)}
          className="glass-card px-4 py-3 text-sm text-text-primary outline-none bg-bg-surface border-border-subtle rounded-2xl cursor-pointer"
        >
          <option value="">All Industries</option>
          {industries.map(ind => (
            <option key={ind} value={ind} className="bg-bg-elevated">{ind}</option>
          ))}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(company => (
          <Link key={company.id} href={`/companies/${company.id}`}>
            <div className="glass-card-hover overflow-hidden group h-full">
              {/* Cover */}
              <div className="relative h-28 bg-gradient-brand overflow-hidden">
                <Image
                  src={company.coverImage}
                  alt={company.name}
                  fill
                  className="object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                />
              </div>

              <div className="p-5 -mt-8 relative">
                <div className="w-14 h-14 rounded-2xl bg-bg-elevated border-2 border-border-default overflow-hidden mb-3">
                  <Image src={company.logo} alt={company.name} width={56} height={56} className="w-full h-full" />
                </div>

                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-text-primary group-hover:text-brand-indigo transition-colors">
                        {company.name}
                      </h3>
                      {company.verified && <Shield className="w-3.5 h-3.5 text-brand-indigo" />}
                    </div>
                    <p className="text-xs text-text-muted">{company.industry} · {company.size} employees</p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Star className="w-3.5 h-3.5 text-warning fill-warning" />
                    <span className="text-sm font-medium text-text-primary">{company.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-4">
                  {company.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {company.benefits.slice(0, 3).map(b => (
                    <Badge key={b} variant="ghost" size="sm">{b}</Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-text-muted">
                    <MapPin className="w-3 h-3" />
                    {company.location}
                  </div>
                  <Badge variant="primary" size="sm">{company.openPositions} open roles</Badge>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="glass-card p-16 text-center">
          <Building2 className="w-12 h-12 text-text-muted mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No companies found</h3>
          <p className="text-text-muted">Try a different search term</p>
        </div>
      )}
    </div>
  );
}
