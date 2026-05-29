import { FileText, Upload, Download, Eye } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DEMO_CANDIDATE } from '@/lib/data/mock-data';

export default function ResumePage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold mb-1">Resume</h1>
        <p className="text-text-secondary text-sm">Manage your resume and CV</p>
      </div>

      {/* Current Resume */}
      {DEMO_CANDIDATE.resumeUrl && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-brand-indigo/15 border border-brand-indigo/20 flex items-center justify-center">
              <FileText className="w-6 h-6 text-brand-indigo" />
            </div>
            <div>
              <p className="text-sm font-semibold text-text-primary">resume-alex-morgan.pdf</p>
              <p className="text-xs text-text-muted">Uploaded on May 15, 2026 · 1.2 MB</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" className="flex-1">
              <Eye className="w-4 h-4" />Preview
            </Button>
            <Button variant="secondary" size="sm" className="flex-1">
              <Download className="w-4 h-4" />Download
            </Button>
            <Button size="sm" className="flex-1">
              <Upload className="w-4 h-4" />Update
            </Button>
          </div>
        </div>
      )}

      {/* Upload zone */}
      <div className="border-2 border-dashed border-border-strong rounded-2xl p-12 text-center hover:border-brand-indigo/50 transition-colors cursor-pointer group">
        <div className="w-14 h-14 rounded-2xl bg-brand-indigo/10 border border-brand-indigo/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
          <Upload className="w-7 h-7 text-brand-indigo" />
        </div>
        <p className="text-sm font-medium text-text-primary mb-1">Upload a New Resume</p>
        <p className="text-xs text-text-muted mb-4">PDF, DOC, or DOCX · Max 5MB</p>
        <Button variant="secondary" size="sm">Browse Files</Button>
      </div>

      {/* Tips */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold mb-3">Resume Tips</h3>
        <ul className="space-y-2">
          {[
            'Keep it to 1-2 pages for most roles',
            'Tailor your resume to each job description',
            'Use specific metrics to quantify achievements',
            'Ensure consistent formatting throughout',
            'Proofread for grammar and spelling errors',
          ].map(tip => (
            <li key={tip} className="flex items-start gap-2 text-xs text-text-muted">
              <span className="text-brand-indigo mt-0.5">→</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
