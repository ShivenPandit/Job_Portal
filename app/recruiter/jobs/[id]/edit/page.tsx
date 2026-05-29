'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation';
import { ArrowLeft, Plus, X, Save, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { JOB_CATEGORIES, SKILLS_LIST } from '@/lib/utils';
import { JOBS } from '@/lib/data/mock-data';
import { toast } from 'sonner';

export default function EditJobPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  
  // Basic mock-fetch
  const job = JOBS.find(j => j.id === params.id);
  
  // If no job found, we could redirect or show 404, but since it's client component we'll do simple check
  
  const [skills, setSkills] = useState<string[]>(job?.skills || []);
  const [skillInput, setSkillInput] = useState('');
  const [requirements, setRequirements] = useState<string[]>(job?.requirements?.length ? job.requirements : ['']);
  const [responsibilities, setResponsibilities] = useState<string[]>(job?.responsibilities?.length ? job.responsibilities : ['']);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!job) {
      toast.error('Job not found.');
      router.push('/recruiter/jobs');
    }
  }, [job, router]);

  if (!job) return null;

  const addSkill = (s: string) => { if (s && !skills.includes(s)) setSkills([...skills, s]); setSkillInput(''); };
  const removeSkill = (s: string) => setSkills(skills.filter(x => x !== s));
  const updateReq = (i: number, val: string) => { const n = [...requirements]; n[i] = val; setRequirements(n); };
  const updateResp = (i: number, val: string) => { const n = [...responsibilities]; n[i] = val; setResponsibilities(n); };
  const addReq = () => setRequirements([...requirements, '']);
  const addResp = () => setResponsibilities([...responsibilities, '']);
  const removeReq = (i: number) => setRequirements(requirements.filter((_, idx) => idx !== i));
  const removeResp = (i: number) => setResponsibilities(responsibilities.filter((_, idx) => idx !== i));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    toast.success('Job updated successfully!');
    router.push('/recruiter/jobs');
  };

  return (
    <div className="max-w-3xl">
      <Link href="/recruiter/jobs" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />Back to Jobs
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold mb-1">Edit Job Posting</h1>
        <p className="text-text-secondary text-sm">Update the details for {job.title}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-base font-semibold">Basic Information</h2>
          <Input label="Job Title" id="title" defaultValue={job.title} placeholder="e.g. Senior Frontend Engineer" required />
          <div className="grid sm:grid-cols-2 gap-4">
            <Select label="Category" id="category" defaultValue={job.category} options={[
              { value: '', label: 'Select category...' },
              ...JOB_CATEGORIES.map(c => ({ value: c, label: c }))
            ]} />
            <Select label="Job Type" id="type" defaultValue={job.type} options={[
              { value: 'full-time', label: 'Full-time' },
              { value: 'part-time', label: 'Part-time' },
              { value: 'contract', label: 'Contract' },
              { value: 'internship', label: 'Internship' },
              { value: 'remote', label: 'Remote' },
              { value: 'hybrid', label: 'Hybrid' },
            ]} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Location" id="location" defaultValue={job.location} placeholder="e.g. San Francisco, CA or Remote" required />
            <Select label="Experience Level" id="experience" defaultValue={job.experienceLevel} options={[
              { value: 'entry', label: 'Entry Level' },
              { value: 'mid', label: 'Mid Level' },
              { value: 'senior', label: 'Senior' },
              { value: 'lead', label: 'Lead' },
              { value: 'executive', label: 'Executive' },
            ]} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Min Salary ($)" id="salMin" type="number" defaultValue={job.salaryMin} placeholder="120000" />
            <Input label="Max Salary ($)" id="salMax" type="number" defaultValue={job.salaryMax} placeholder="180000" />
          </div>
          <Input label="Application Deadline" id="deadline" type="date" />
        </div>

        {/* Description */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-base font-semibold">Job Description</h2>
          <Textarea label="Description" id="description" defaultValue={job.description} rows={6}
            placeholder="Describe the role, team, and what the candidate will work on..." required />
        </div>

        {/* Responsibilities */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Responsibilities</h2>
            <Button type="button" variant="secondary" size="sm" onClick={addResp}><Plus className="w-3.5 h-3.5" />Add</Button>
          </div>
          <div className="space-y-2">
            {responsibilities.map((r, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={r}
                  onChange={e => updateResp(i, e.target.value)}
                  placeholder={`Responsibility ${i + 1}...`}
                  className="flex-1 bg-bg-elevated border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-brand-indigo"
                />
                {responsibilities.length > 1 && (
                  <button type="button" onClick={() => removeResp(i)} className="w-9 h-9 flex-shrink-0 rounded-xl text-error hover:bg-error/10 flex items-center justify-center transition-all">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Requirements</h2>
            <Button type="button" variant="secondary" size="sm" onClick={addReq}><Plus className="w-3.5 h-3.5" />Add</Button>
          </div>
          <div className="space-y-2">
            {requirements.map((r, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={r}
                  onChange={e => updateReq(i, e.target.value)}
                  placeholder={`Requirement ${i + 1}...`}
                  className="flex-1 bg-bg-elevated border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-brand-indigo"
                />
                {requirements.length > 1 && (
                  <button type="button" onClick={() => removeReq(i)} className="w-9 h-9 flex-shrink-0 rounded-xl text-error hover:bg-error/10 flex items-center justify-center transition-all">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-base font-semibold">Required Skills</h2>
          <div className="flex gap-2">
            <input
              list="skill-list"
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput.trim()); } }}
              placeholder="Type a skill..."
              className="flex-1 bg-bg-elevated border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-brand-indigo"
            />
            <datalist id="skill-list">
              {SKILLS_LIST.filter(s => !skills.includes(s)).map(s => <option key={s} value={s} />)}
            </datalist>
            <Button type="button" onClick={() => addSkill(skillInput.trim())}>Add</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <div key={skill} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)}><X className="w-3.5 h-3.5 hover:text-error" /></button>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => router.push('/recruiter/jobs')}>
            Cancel
          </Button>
          <Button type="submit" loading={saving}>
            <Save className="w-4 h-4" />
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
