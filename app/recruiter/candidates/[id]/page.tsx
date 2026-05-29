import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft, MapPin, Mail, Phone, Globe2, GitBranch,
  CheckCircle2, Briefcase, GraduationCap, Star, Calendar,
  FileText, MessageSquare, UserCheck, UserX, Clock, ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { DEMO_CANDIDATE, APPLICATIONS } from '@/lib/data/mock-data';
import { formatDate, timeAgo } from '@/lib/utils';

export default function CandidateReviewPage({ params }: { params: { id: string } }) {
  const candidate = DEMO_CANDIDATE;
  const candidateApps = APPLICATIONS.filter(a => a.candidate.id === candidate.id);

  return (
    <div className="max-w-5xl">
      <Link href="/recruiter/candidates" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />Back to Candidates
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Profile */}
        <div className="lg:col-span-2 space-y-5">
          {/* Header */}
          <div className="glass-card p-6">
            <div className="flex items-start gap-5 mb-5">
              <Image src={candidate.avatar} alt={candidate.firstName} width={72} height={72} className="rounded-2xl flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="text-xl font-display font-bold mb-0.5">
                      {candidate.firstName} {candidate.lastName}
                    </h1>
                    <p className="text-sm text-text-secondary">{candidate.headline}</p>
                  </div>
                  {candidate.isOpenToWork && (
                    <Badge variant="success" dot>Open to Work</Badge>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 mt-3 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{candidate.location}</span>
                  <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{candidate.email}</span>
                  {candidate.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{candidate.phone}</span>}
                </div>
              </div>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed mb-4">{candidate.bio}</p>

            <div className="flex flex-wrap gap-2">
              {candidate.socialLinks.linkedin && (
                <a href={candidate.socialLinks.linkedin} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-text-secondary bg-bg-elevated border border-border-default hover:text-text-primary transition-all">
                  <Globe2 className="w-3.5 h-3.5" />LinkedIn
                </a>
              )}
              {candidate.socialLinks.github && (
                <a href={candidate.socialLinks.github} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-text-secondary bg-bg-elevated border border-border-default hover:text-text-primary transition-all">
                  <GitBranch className="w-3.5 h-3.5" />GitHub
                </a>
              )}
              {candidate.socialLinks.portfolio && (
                <a href={candidate.socialLinks.portfolio} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-text-secondary bg-bg-elevated border border-border-default hover:text-text-primary transition-all">
                  <Globe2 className="w-3.5 h-3.5" />Portfolio
                </a>
              )}
              {candidate.resumeUrl && (
                <a href={candidate.resumeUrl} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-brand-indigo bg-brand-indigo/10 border border-brand-indigo/20 hover:bg-brand-indigo/20 transition-all">
                  <FileText className="w-3.5 h-3.5" />View Resume <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>

          {/* Skills */}
          <div className="glass-card p-5">
            <h2 className="text-base font-semibold mb-3">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map(skill => (
                <Badge key={skill} variant="ghost">{skill}</Badge>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="glass-card p-5">
            <h2 className="text-base font-semibold mb-4">Experience</h2>
            <div className="space-y-5">
              {candidate.experience.map(exp => (
                <div key={exp.id} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border-default flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {exp.companyLogo ? <Image src={exp.companyLogo} alt={exp.company} width={40} height={40} /> : <Briefcase className="w-4 h-4 text-text-muted" />}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-text-primary">{exp.title}</h3>
                    <p className="text-xs text-text-muted">{exp.company} · {exp.location}</p>
                    <p className="text-xs text-text-muted">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</p>
                    <p className="text-sm text-text-secondary mt-2 leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {exp.skills.map(s => <Badge key={s} variant="ghost" size="sm">{s}</Badge>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="glass-card p-5">
            <h2 className="text-base font-semibold mb-4">Education</h2>
            {candidate.education.map(edu => (
              <div key={edu.id} className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border-default flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-4 h-4 text-text-muted" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-text-primary">{edu.institution}</h3>
                  <p className="text-xs text-text-muted">{edu.degree} in {edu.field}</p>
                  <p className="text-xs text-text-muted">{edu.startYear} – {edu.endYear || 'Present'}{edu.gpa ? ` · GPA: ${edu.gpa}` : ''}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Application Timeline */}
          {candidateApps.length > 0 && (
            <div className="glass-card p-5">
              <h2 className="text-base font-semibold mb-4">Application Timeline</h2>
              {candidateApps.map(app => (
                <div key={app.id} className="mb-4 last:mb-0">
                  <p className="text-xs font-medium text-text-secondary mb-2">{app.job.title}</p>
                  <div className="space-y-2">
                    {app.timeline.map(event => (
                      <div key={event.id} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-indigo mt-0.5 flex-shrink-0" />
                        <span className="text-text-secondary">{event.status.replace('-', ' ')}</span>
                        <span className="text-text-muted ml-auto">{timeAgo(event.date)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-4">
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-4">Actions</h3>
            <div className="space-y-2">
              <Button className="w-full" size="sm">
                <UserCheck className="w-4 h-4" />Shortlist Candidate
              </Button>
              <Link href="/recruiter/interviews">
                <Button variant="secondary" className="w-full" size="sm">
                  <Calendar className="w-4 h-4" />Schedule Interview
                </Button>
              </Link>
              <Button variant="ghost" className="w-full text-text-secondary" size="sm">
                <MessageSquare className="w-4 h-4" />Send Message
              </Button>
              <Button variant="danger" className="w-full" size="sm">
                <UserX className="w-4 h-4" />Reject
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-3">Candidate Stats</h3>
            <div className="space-y-2">
              {[
                { label: 'Experience', value: `${candidate.experience.length} roles` },
                { label: 'Skills', value: `${candidate.skills.length} listed` },
                { label: 'Profile', value: `${candidate.profileCompletion}% complete` },
                { label: 'Salary Expect.', value: `$${Math.floor(candidate.expectedSalaryMin/1000)}k–$${Math.floor(candidate.expectedSalaryMax/1000)}k` },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-xs">
                  <span className="text-text-muted">{label}</span>
                  <span className="text-text-primary font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recruiter Notes */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold mb-3">Recruiter Notes</h3>
            <textarea
              defaultValue="Strong portfolio and solid React experience. Proceed to technical interview."
              className="w-full bg-bg-elevated border border-border-default rounded-xl px-3 py-2.5 text-xs text-text-secondary placeholder:text-text-muted outline-none focus:border-brand-indigo resize-none"
              rows={4}
            />
            <Button variant="secondary" size="sm" className="w-full mt-2 text-xs">Save Notes</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
