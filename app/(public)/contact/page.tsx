'use client';

import { useState } from 'react';
import { Mail, MapPin, Phone, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { toast } from 'sonner';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you within 24 hours.");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-bold mb-3">Get in Touch</h1>
        <p className="text-text-secondary max-w-lg mx-auto">
          Have a question, feedback, or want to partner with us? We&apos;d love to hear from you.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-4">
          {[
            { icon: Mail, title: 'Email', value: 'hello@aetherjobs.com', color: '#6366F1' },
            { icon: Phone, title: 'Phone', value: '+1 (555) 000-0000', color: '#8B5CF6' },
            { icon: MapPin, title: 'Office', value: 'San Francisco, CA 94102', color: '#3B82F6' },
            { icon: MessageSquare, title: 'Live Chat', value: 'Available 9am–6pm PST', color: '#10B981' },
          ].map(({ icon: Icon, title, value, color }) => (
            <div key={title} className="glass-card p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <div>
                <p className="text-xs text-text-muted mb-0.5">{title}</p>
                <p className="text-sm font-medium text-text-primary">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="glass-card p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-success/15 border border-success/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">Message Sent!</h3>
                <p className="text-text-secondary">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="First Name" placeholder="John" required id="firstName" />
                  <Input label="Last Name" placeholder="Doe" required id="lastName" />
                </div>
                <Input label="Email" type="email" placeholder="john@example.com" required id="email" />
                <Select
                  label="Topic"
                  id="topic"
                  options={[
                    { value: '', label: 'Select a topic...' },
                    { value: 'general', label: 'General Inquiry' },
                    { value: 'job-seeker', label: 'Job Seeker Support' },
                    { value: 'recruiter', label: 'Recruiter / Employer' },
                    { value: 'technical', label: 'Technical Issue' },
                    { value: 'partnership', label: 'Partnership' },
                    { value: 'press', label: 'Press & Media' },
                  ]}
                />
                <Textarea
                  label="Message"
                  id="message"
                  placeholder="Tell us how we can help..."
                  rows={5}
                  required
                />
                <Button type="submit" size="lg" className="w-full" loading={loading}>
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
