'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  User, Briefcase, GraduationCap, Code2, FolderOpen,
  Link2, FileUp, ChevronRight, ChevronLeft, CheckCircle2,
  Plus, Trash2, X, GitBranch, Globe2, MessageCircle, MapPin, Phone, Mail, Calendar, DollarSign, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { DEMO_CANDIDATE } from '@/lib/data/mock-data';
import { SKILLS_LIST } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const STEPS = [
  { id: 1, label: 'Basic Info', icon: User },
  { id: 2, label: 'Skills', icon: Code2 },
  { id: 3, label: 'Education', icon: GraduationCap },
  { id: 4, label: 'Experience', icon: Briefcase },
  { id: 5, label: 'Projects', icon: FolderOpen },
  { id: 6, label: 'Social Links', icon: Link2 },
  { id: 7, label: 'Resume', icon: FileUp },
];

export default function ProfileBuilderPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [skills, setSkills] = useState<string[]>(DEMO_CANDIDATE.skills);
  const [skillInput, setSkillInput] = useState('');
  const [saving, setSaving] = useState(false);

  const isStepComplete = (step: number) => step < currentStep;

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    toast.success('Profile updated successfully!');
  };

  const addSkill = (skill: string) => {
    if (skill && !skills.includes(skill) && skills.length < 20) {
      setSkills([...skills, skill]);
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => setSkills(skills.filter(s => s !== skill));

  const nextStep = () => {
    if (currentStep < 7) setCurrentStep(currentStep + 1);
    else handleSave();
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-display font-bold mb-1">Build Your Profile</h1>
        <p className="text-text-secondary text-sm">Complete your profile to get discovered by top companies</p>
      </div>

      {/* Progress Stepper */}
      <div className="glass-card p-4 mb-6">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-border-subtle z-0" />
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isActive = step.id === currentStep;
            const isDone = step.id < currentStep;
            return (
              <button
                key={step.id}
                onClick={() => setCurrentStep(step.id)}
                className="relative z-10 flex flex-col items-center gap-1.5 group"
              >
                <div className={cn(
                  'w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200',
                  isActive ? 'bg-gradient-brand shadow-glow-sm' : isDone ? 'bg-success/20 border border-success/40' : 'bg-bg-elevated border border-border-default'
                )}>
                  {isDone ? (
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  ) : (
                    <Icon className={cn('w-4 h-4', isActive ? 'text-white' : 'text-text-muted')} />
                  )}
                </div>
                <span className={cn(
                  'text-[10px] font-medium hidden sm:block transition-colors',
                  isActive ? 'text-brand-indigo' : isDone ? 'text-success' : 'text-text-muted'
                )}>
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mt-2 sm:hidden text-center text-xs text-text-muted">
          Step {currentStep} of {STEPS.length}: <span className="text-text-primary font-medium">{STEPS[currentStep - 1].label}</span>
        </div>
      </div>

      {/* Step Content */}
      <div className="glass-card p-6 sm:p-8 mb-5">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="space-y-5">
            <h2 className="text-lg font-display font-bold">Basic Information</h2>
            <div className="flex items-center gap-4 mb-6">
              <Image src={DEMO_CANDIDATE.avatar} alt="Avatar" width={64} height={64} className="rounded-2xl" />
              <div>
                <Button variant="secondary" size="sm">Change Photo</Button>
                <p className="text-xs text-text-muted mt-1">JPG, PNG or WebP · Max 2MB</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="First Name" id="firstName" defaultValue={DEMO_CANDIDATE.firstName} />
              <Input label="Last Name" id="lastName" defaultValue={DEMO_CANDIDATE.lastName} />
            </div>
            <Input label="Professional Headline" id="headline" defaultValue={DEMO_CANDIDATE.headline}
              placeholder="e.g. Senior Frontend Engineer · React Specialist" />
            <Textarea label="Bio" id="bio" defaultValue={DEMO_CANDIDATE.bio} rows={4}
              placeholder="Tell employers about yourself..." />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Location" id="location" defaultValue={DEMO_CANDIDATE.location} icon={<MapPin className="w-4 h-4" />} />
              <Input label="Phone" id="phone" defaultValue={DEMO_CANDIDATE.phone} icon={<Phone className="w-4 h-4" />} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Expected Salary Min ($)" id="salMin" type="number" defaultValue={DEMO_CANDIDATE.expectedSalaryMin} />
              <Input label="Expected Salary Max ($)" id="salMax" type="number" defaultValue={DEMO_CANDIDATE.expectedSalaryMax} />
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-elevated border border-border-default">
              <input type="checkbox" id="openToWork" defaultChecked={DEMO_CANDIDATE.isOpenToWork} className="w-4 h-4 rounded accent-brand-indigo" />
              <label htmlFor="openToWork" className="text-sm text-text-secondary cursor-pointer">
                I&apos;m <strong>open to work</strong> and ready for new opportunities
              </label>
            </div>
          </div>
        )}

        {/* Step 2: Skills */}
        {currentStep === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-display font-bold mb-1">Skills & Expertise</h2>
              <p className="text-sm text-text-muted">Add up to 20 skills that best represent your expertise</p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a skill and press Enter..."
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(skillInput.trim()); } }}
                list="skills-list"
                className="flex-1 bg-bg-elevated border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-brand-indigo"
              />
              <datalist id="skills-list">
                {SKILLS_LIST.filter(s => !skills.includes(s)).map(s => <option key={s} value={s} />)}
              </datalist>
              <Button size="md" onClick={() => addSkill(skillInput.trim())}>Add</Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <div key={skill} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20">
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="hover:text-error transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div>
              <p className="text-xs text-text-muted mb-2">Suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {SKILLS_LIST.filter(s => !skills.includes(s)).slice(0, 12).map(skill => (
                  <button key={skill} onClick={() => addSkill(skill)} className="badge-ghost hover:border-brand-indigo/40 hover:text-brand-indigo transition-all cursor-pointer">
                    + {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Education */}
        {currentStep === 3 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-display font-bold">Education</h2>
              <Button variant="secondary" size="sm"><Plus className="w-4 h-4" />Add Education</Button>
            </div>
            {DEMO_CANDIDATE.education.map(edu => (
              <div key={edu.id} className="glass-card p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">{edu.institution}</h3>
                    <p className="text-xs text-text-muted">{edu.degree} in {edu.field} · {edu.startYear}–{edu.endYear || 'Present'}</p>
                  </div>
                  <button className="text-error hover:bg-error/10 p-1.5 rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Institution" id="inst" defaultValue={edu.institution} />
                  <Input label="Degree" id="deg" defaultValue={edu.degree} />
                  <Input label="Field of Study" id="field" defaultValue={edu.field} />
                  <Input label="GPA" id="gpa" defaultValue={edu.gpa} />
                  <Input label="Start Year" id="startYear" type="number" defaultValue={edu.startYear} />
                  <Input label="End Year" id="endYear" type="number" defaultValue={edu.endYear || ''} placeholder="Leave empty if current" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 4: Experience */}
        {currentStep === 4 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-display font-bold">Work Experience</h2>
              <Button variant="secondary" size="sm"><Plus className="w-4 h-4" />Add Experience</Button>
            </div>
            {DEMO_CANDIDATE.experience.map(exp => (
              <div key={exp.id} className="glass-card p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-semibold text-text-primary">{exp.title}</h3>
                    <p className="text-xs text-text-muted">{exp.company} · {exp.startDate} – {exp.endDate || 'Present'}</p>
                  </div>
                  <button className="text-error hover:bg-error/10 p-1.5 rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="Company" id="co" defaultValue={exp.company} />
                  <Input label="Title" id="title" defaultValue={exp.title} />
                  <Input label="Location" id="loc" defaultValue={exp.location} />
                  <Select label="Employment Type" id="empType" options={[
                    { value: 'full-time', label: 'Full-time' },
                    { value: 'part-time', label: 'Part-time' },
                    { value: 'contract', label: 'Contract' },
                    { value: 'internship', label: 'Internship' },
                  ]} />
                  <Input label="Start Date" id="startDate" type="month" defaultValue={exp.startDate} />
                  <Input label="End Date" id="endDate" type="month" defaultValue={exp.endDate || ''} />
                </div>
                <div className="mt-3">
                  <Textarea label="Description" id="desc" defaultValue={exp.description} rows={3} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 5: Projects */}
        {currentStep === 5 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-display font-bold">Projects</h2>
              <Button variant="secondary" size="sm"><Plus className="w-4 h-4" />Add Project</Button>
            </div>
            {DEMO_CANDIDATE.projects.map(proj => (
              <div key={proj.id} className="glass-card p-5">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-sm font-semibold text-text-primary">{proj.name}</h3>
                  <button className="text-error hover:bg-error/10 p-1.5 rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-3">
                  <Input label="Project Name" id="pname" defaultValue={proj.name} />
                  <Textarea label="Description" id="pdesc" defaultValue={proj.description} rows={3} />
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Input label="Live URL" id="purl" defaultValue={proj.url} placeholder="https://..." />
                    <Input label="GitHub URL" id="pgit" defaultValue={proj.github} placeholder="https://github.com/..." />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 6: Social Links */}
        {currentStep === 6 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-display font-bold mb-1">Social Links</h2>
              <p className="text-sm text-text-muted">Help employers learn more about you</p>
            </div>
            {[
              { key: 'linkedin', label: 'LinkedIn', icon: Globe2, placeholder: 'https://linkedin.com/in/...' },
              { key: 'github', label: 'GitHub', icon: GitBranch, placeholder: 'https://github.com/...' },
              { key: 'portfolio', label: 'Portfolio', icon: Globe2, placeholder: 'https://yoursite.com' },
              { key: 'twitter', label: 'Twitter / X', icon: MessageCircle, placeholder: 'https://twitter.com/...' },
            ].map(({ key, label, icon: Icon, placeholder }) => (
              <Input
                key={key}
                label={label}
                id={key}
                type="url"
                placeholder={placeholder}
                defaultValue={(DEMO_CANDIDATE.socialLinks as any)[key]}
                icon={<Icon className="w-4 h-4" />}
              />
            ))}
          </div>
        )}

        {/* Step 7: Resume */}
        {currentStep === 7 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-display font-bold mb-1">Upload Resume</h2>
              <p className="text-sm text-text-muted">PDF format recommended · Max 5MB</p>
            </div>

            <div className="border-2 border-dashed border-border-strong rounded-2xl p-10 text-center hover:border-brand-indigo/50 transition-colors cursor-pointer group">
              <div className="w-12 h-12 rounded-2xl bg-brand-indigo/10 border border-brand-indigo/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
                <FileUp className="w-6 h-6 text-brand-indigo" />
              </div>
              <p className="text-sm font-medium text-text-primary mb-1">Drag & drop your resume here</p>
              <p className="text-xs text-text-muted mb-4">or click to browse files</p>
              <Button variant="secondary" size="sm">Browse Files</Button>
            </div>

            {DEMO_CANDIDATE.resumeUrl && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-success/10 border border-success/20">
                <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">Resume uploaded</p>
                  <p className="text-xs text-text-muted">{DEMO_CANDIDATE.resumeUrl}</p>
                </div>
                <Button variant="ghost" size="sm">Update</Button>
              </div>
            )}

            <div className="glass-card p-4 flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-brand-indigo mt-0.5 flex-shrink-0" />
              <p className="text-xs text-text-secondary">
                Make sure your resume is up-to-date and tailored to the roles you&apos;re applying for.
                A strong resume significantly improves your chances.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </Button>
        <span className="text-xs text-text-muted">Step {currentStep} of {STEPS.length}</span>
        <Button onClick={nextStep} loading={saving && currentStep === 7}>
          {currentStep === 7 ? 'Save Profile' : 'Continue'}
          {currentStep < 7 && <ChevronRight className="w-4 h-4" />}
          {currentStep === 7 && <CheckCircle2 className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
