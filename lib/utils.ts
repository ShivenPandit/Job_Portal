import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSalary(min: number, max: number, currency: string = 'USD', period: string = 'year'): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  });

  if (period === 'year') {
    return `${formatter.format(min / 1000)}k – ${formatter.format(max / 1000)}k`;
  }
  return `${formatter.format(min)} – ${formatter.format(max)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor(diffMs / (1000 * 60));

  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const JOB_CATEGORIES = [
  'Engineering',
  'Design',
  'Product',
  'Marketing',
  'Sales',
  'Data & Analytics',
  'Finance',
  'Operations',
  'Customer Success',
  'Legal',
  'HR & People',
  'DevOps & Infrastructure',
];

export const SKILLS_LIST = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Python', 'Node.js',
  'Go', 'Rust', 'Java', 'Kotlin', 'Swift', 'GraphQL', 'REST APIs',
  'PostgreSQL', 'MongoDB', 'Redis', 'Kubernetes', 'Docker', 'AWS',
  'GCP', 'Azure', 'Terraform', 'CI/CD', 'Git', 'Figma', 'Sketch',
  'Adobe XD', 'Tailwind CSS', 'Vue.js', 'Angular', 'PHP', 'Laravel',
  'Django', 'FastAPI', 'Machine Learning', 'TensorFlow', 'PyTorch',
  'Data Science', 'SQL', 'Pandas', 'Spark', 'Airflow', 'dbt',
];

export const LOCATIONS = [
  'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA',
  'Boston, MA', 'Los Angeles, CA', 'Chicago, IL', 'Denver, CO',
  'Remote', 'Hybrid', 'London, UK', 'Berlin, Germany', 'Toronto, Canada',
];
