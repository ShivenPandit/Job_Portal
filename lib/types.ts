// ============================================
// AETHER JOBS — GLOBAL TYPE DEFINITIONS
// ============================================

export type UserRole = 'candidate' | 'recruiter';

export type JobType = 'full-time' | 'part-time' | 'contract' | 'internship' | 'remote' | 'hybrid';

export type ExperienceLevel = 'entry' | 'mid' | 'senior' | 'lead' | 'executive';

export type ApplicationStatus =
  | 'applied'
  | 'under-review'
  | 'shortlisted'
  | 'interview-scheduled'
  | 'selected'
  | 'rejected';

export type PipelineStage =
  | 'applied'
  | 'screening'
  | 'shortlisted'
  | 'interview'
  | 'offer'
  | 'hired';

// ============================================
// COMPANY
// ============================================

export interface Company {
  id: string;
  name: string;
  logo: string;
  website: string;
  industry: string;
  size: string; // e.g. "11-50", "1000+"
  founded: number;
  location: string;
  description: string;
  culture: string;
  benefits: string[];
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
  openPositions: number;
  rating: number;
  reviewCount: number;
  verified: boolean;
  featured: boolean;
  coverImage: string;
}

// ============================================
// JOB
// ============================================

export interface Job {
  id: string;
  title: string;
  company: Company;
  location: string;
  type: JobType;
  experienceLevel: ExperienceLevel;
  salaryMin: number;
  salaryMax: number;
  salaryCurrency: string;
  salaryPeriod: 'year' | 'month' | 'hour';
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
  skills: string[];
  category: string;
  postedAt: string; // ISO date
  deadline: string; // ISO date
  applicants: number;
  views: number;
  featured: boolean;
  remote: boolean;
  urgent: boolean;
}

// ============================================
// USER / CANDIDATE
// ============================================

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: number;
  endYear: number | null;
  current: boolean;
  gpa?: string;
  description?: string;
}

export interface Experience {
  id: string;
  company: string;
  companyLogo?: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  description: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  github?: string;
  techStack: string[];
  startDate: string;
  endDate?: string;
}

export interface CandidateProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar: string;
  headline: string;
  bio: string;
  location: string;
  availableFrom: string;
  expectedSalaryMin: number;
  expectedSalaryMax: number;
  skills: string[];
  languages: string[];
  education: Education[];
  experience: Experience[];
  projects: Project[];
  socialLinks: {
    linkedin?: string;
    github?: string;
    portfolio?: string;
    twitter?: string;
  };
  resumeUrl?: string;
  profileCompletion: number;
  isOpenToWork: boolean;
}

// ============================================
// APPLICATION
// ============================================

export interface Application {
  id: string;
  job: Job;
  candidate: CandidateProfile;
  status: ApplicationStatus;
  pipelineStage: PipelineStage;
  appliedAt: string;
  updatedAt: string;
  coverLetter?: string;
  notes?: string;
  timeline: ApplicationTimelineEvent[];
  recruiterNotes?: string;
  interviewDate?: string;
}

export interface ApplicationTimelineEvent {
  id: string;
  status: ApplicationStatus;
  date: string;
  note?: string;
}

// ============================================
// INTERVIEW
// ============================================

export type InterviewType = 'phone' | 'video' | 'in-person' | 'technical' | 'panel';
export type InterviewResult = 'pending' | 'passed' | 'failed' | 'cancelled';

export interface Interview {
  id: string;
  applicationId: string;
  candidate: CandidateProfile;
  job: Job;
  type: InterviewType;
  scheduledAt: string;
  duration: number; // minutes
  meetingLink?: string;
  location?: string;
  notes?: string;
  result: InterviewResult;
  interviewers: string[];
}

// ============================================
// RECRUITER
// ============================================

export interface RecruiterProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
  title: string;
  company: Company;
  phone?: string;
  bio?: string;
}

// ============================================
// NOTIFICATIONS
// ============================================

export type NotificationType =
  | 'application_update'
  | 'interview_scheduled'
  | 'job_match'
  | 'profile_view'
  | 'message'
  | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

// ============================================
// ANALYTICS
// ============================================

export interface RecruiterAnalytics {
  totalJobs: number;
  activeJobs: number;
  totalApplicants: number;
  interviewsScheduled: number;
  hiredCandidates: number;
  averageTimeToHire: number; // days
  offerAcceptanceRate: number;
  applicationsByStage: { stage: string; count: number }[];
  applicationsOverTime: { date: string; count: number }[];
  topSources: { source: string; count: number }[];
}
