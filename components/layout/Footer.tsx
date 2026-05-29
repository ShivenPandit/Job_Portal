import Link from 'next/link';
import { Zap, MessageCircle, Globe2, GitBranch, Mail } from 'lucide-react';

const FOOTER_LINKS = {
  'Product': [
    { label: 'Browse Jobs', href: '/jobs' },
    { label: 'Companies', href: '/companies' },
    { label: 'Salary Explorer', href: '/jobs' },
    { label: 'Remote Jobs', href: '/jobs?type=remote' },
  ],
  'For Recruiters': [
    { label: 'Post a Job', href: '/register?role=recruiter' },
    { label: 'Recruiter Dashboard', href: '/recruiter/dashboard' },
    { label: 'Candidate Search', href: '/recruiter/candidates' },
    { label: 'Pricing', href: '/' },
  ],
  'Company': [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '/' },
    { label: 'Careers', href: '/jobs' },
  ],
  'Legal': [
    { label: 'Privacy Policy', href: '/' },
    { label: 'Terms of Service', href: '/' },
    { label: 'Cookie Policy', href: '/' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-surface/50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 group mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-text-primary">
                Aether <span className="gradient-text-brand">Jobs</span>
              </span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed mb-5">
              Connecting world-class talent with companies building the future.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: MessageCircle, href: '#', label: 'Twitter' },
                { icon: Globe2, href: '#', label: 'LinkedIn' },
                { icon: GitBranch, href: '#', label: 'GitHub' },
                { icon: Mail, href: 'mailto:hello@aetherjobs.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-bg-elevated border border-border-default flex items-center justify-center text-text-muted hover:text-text-primary hover:border-border-strong transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold text-text-primary mb-4">{section}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted hover:text-text-secondary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">
            © 2026 Aether Jobs. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Built for modern careers. Designed with ❤️
          </p>
        </div>
      </div>
    </footer>
  );
}
