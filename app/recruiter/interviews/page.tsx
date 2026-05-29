'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Calendar, Plus, Clock, Video, Phone, MapPin, Users,
  CheckCircle2, XCircle, AlertCircle, ExternalLink
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { INTERVIEWS } from '@/lib/data/mock-data';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const TYPE_ICONS: Record<string, React.ElementType> = {
  video: Video,
  phone: Phone,
  'in-person': MapPin,
  technical: CheckCircle2,
  panel: Users,
};

const RESULT_CONFIG = {
  pending: { label: 'Pending', variant: 'warning' as const },
  passed: { label: 'Passed', variant: 'success' as const },
  failed: { label: 'Failed', variant: 'error' as const },
  cancelled: { label: 'Cancelled', variant: 'ghost' as const },
};

export default function InterviewsPage() {
  const [showScheduler, setShowScheduler] = useState(false);
  const [scheduling, setScheduling] = useState(false);

  const handleSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setScheduling(true);
    await new Promise(r => setTimeout(r, 1200));
    setScheduling(false);
    setShowScheduler(false);
    toast.success('Interview scheduled successfully! Candidate has been notified.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold mb-1">Interviews</h1>
          <p className="text-text-secondary text-sm">{INTERVIEWS.length} scheduled interviews</p>
        </div>
        <Button onClick={() => setShowScheduler(!showScheduler)}>
          <Plus className="w-4 h-4" />Schedule Interview
        </Button>
      </div>

      {/* Scheduler Form */}
      {showScheduler && (
        <div className="glass-card p-6">
          <h2 className="text-base font-semibold mb-5">Schedule New Interview</h2>
          <form onSubmit={handleSchedule} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Select
                label="Candidate"
                id="candidate"
                options={[
                  { value: '', label: 'Select candidate...' },
                  { value: 'candidate-1', label: 'Alex Morgan' },
                ]}
              />
              <Select
                label="Interview Type"
                id="type"
                options={[
                  { value: 'video', label: 'Video Call' },
                  { value: 'phone', label: 'Phone Screen' },
                  { value: 'technical', label: 'Technical Interview' },
                  { value: 'panel', label: 'Panel Interview' },
                  { value: 'in-person', label: 'In-Person' },
                ]}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Date & Time" id="datetime" type="datetime-local" required />
              <Select
                label="Duration"
                id="duration"
                options={[
                  { value: '30', label: '30 minutes' },
                  { value: '45', label: '45 minutes' },
                  { value: '60', label: '1 hour' },
                  { value: '90', label: '1.5 hours' },
                ]}
              />
            </div>
            <Input label="Meeting Link (optional)" id="link" type="url" placeholder="https://meet.google.com/..." />
            <Input label="Interviewers (comma-separated)" id="interviewers" placeholder="John Doe, Jane Smith" />
            <Textarea label="Notes" id="notes" rows={3} placeholder="Interview focus areas, topics to cover..." />
            <div className="flex gap-3">
              <Button type="button" variant="secondary" className="flex-1" onClick={() => setShowScheduler(false)}>Cancel</Button>
              <Button type="submit" className="flex-1" loading={scheduling}>
                <Calendar className="w-4 h-4" />Schedule Interview
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Interview Cards */}
      <div className="grid sm:grid-cols-2 gap-4">
        {INTERVIEWS.map(interview => {
          const TypeIcon = TYPE_ICONS[interview.type] || Video;
          const resultConfig = RESULT_CONFIG[interview.result];
          return (
            <div key={interview.id} className="glass-card p-5">
              <div className="flex items-start gap-4 mb-4">
                <Image src={interview.candidate.avatar} alt={interview.candidate.firstName} width={44} height={44} className="rounded-xl flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-text-primary">
                    {interview.candidate.firstName} {interview.candidate.lastName}
                  </h3>
                  <p className="text-xs text-text-muted">{interview.job.title}</p>
                </div>
                <Badge variant={resultConfig.variant} size="sm" dot>{resultConfig.label}</Badge>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { icon: TypeIcon, label: interview.type.replace('-', ' ') },
                  { icon: Calendar, label: formatDate(interview.scheduledAt) },
                  { icon: Clock, label: `${interview.duration} min` },
                  { icon: Users, label: interview.interviewers.join(', ') },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-xs text-text-muted">
                    <Icon className="w-3.5 h-3.5 text-brand-indigo flex-shrink-0" />
                    <span className="truncate">{label}</span>
                  </div>
                ))}
              </div>

              {interview.notes && (
                <p className="text-xs text-text-muted italic border-t border-border-subtle pt-3 mb-3">
                  Note: {interview.notes}
                </p>
              )}

              {interview.meetingLink && (
                <a href={interview.meetingLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="w-full">
                    <ExternalLink className="w-3.5 h-3.5" />Join Meeting
                  </Button>
                </a>
              )}

              <div className="grid grid-cols-3 gap-2 mt-2">
                <button onClick={() => toast.success('Marked as Passed')} className="py-1.5 text-xs rounded-xl text-success border border-success/30 hover:bg-success/10 transition-all">
                  ✓ Pass
                </button>
                <button onClick={() => toast.error('Marked as Failed')} className="py-1.5 text-xs rounded-xl text-error border border-error/30 hover:bg-error/10 transition-all">
                  ✗ Fail
                </button>
                <button onClick={() => toast.info('Interview cancelled')} className="py-1.5 text-xs rounded-xl text-text-muted border border-border-default hover:bg-bg-elevated transition-all">
                  Cancel
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {INTERVIEWS.length === 0 && (
        <div className="glass-card p-16 text-center">
          <Calendar className="w-10 h-10 text-text-muted mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold mb-2">No interviews scheduled</h3>
          <p className="text-text-muted mb-4">Schedule interviews to start evaluating candidates.</p>
          <Button onClick={() => setShowScheduler(true)}>Schedule Interview</Button>
        </div>
      )}
    </div>
  );
}
