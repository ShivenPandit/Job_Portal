'use client';

import { useState } from 'react';
import { User, Lock, Bell, Shield, Trash2, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const TABS = [
  { id: 'profile', label: 'Profile Settings', icon: User },
  { id: 'password', label: 'Password', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'privacy', label: 'Privacy & Safety', icon: Shield },
];

export default function CandidateSettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold mb-1">Settings</h1>
        <p className="text-text-secondary text-sm">Manage your account preferences</p>
      </div>

      <div className="flex gap-6">
        {/* Tab Nav */}
        <aside className="w-48 flex-shrink-0 space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-all',
                activeTab === id ? 'text-white bg-gradient-brand shadow-glow-sm' : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="glass-card p-6 space-y-4">
              <h2 className="text-base font-semibold mb-4">Profile Information</h2>
              <Input label="Display Name" id="displayName" defaultValue="Alex Morgan" />
              <Input label="Email Address" id="email" type="email" defaultValue="alex.morgan@example.com" />
              <Input label="Phone Number" id="phone" defaultValue="+1 (555) 234-5678" />
              <Input label="Location" id="location" defaultValue="San Francisco, CA" />
              <div className="flex items-center justify-between p-3 rounded-xl bg-bg-elevated border border-border-default">
                <div>
                  <p className="text-sm font-medium text-text-primary">Open to Work</p>
                  <p className="text-xs text-text-muted">Show recruiters you&apos;re available</p>
                </div>
                <label className="relative inline-flex cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-10 h-5 bg-bg-overlay rounded-full peer-checked:bg-brand-indigo transition-colors" />
                  <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
                </label>
              </div>
              <Button onClick={handleSave} loading={saving} className="w-full">
                <Save className="w-4 h-4" />Save Changes
              </Button>
            </div>
          )}

          {activeTab === 'password' && (
            <div className="glass-card p-6 space-y-4">
              <h2 className="text-base font-semibold mb-4">Change Password</h2>
              <Input label="Current Password" id="current" type="password" placeholder="••••••••" />
              <Input label="New Password" id="new" type="password" placeholder="Min. 8 characters" />
              <Input label="Confirm New Password" id="confirm" type="password" placeholder="••••••••" />
              <Button onClick={handleSave} loading={saving} className="w-full">
                <Save className="w-4 h-4" />Update Password
              </Button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="glass-card p-6 space-y-4">
              <h2 className="text-base font-semibold mb-4">Notification Preferences</h2>
              {[
                { label: 'Application Updates', desc: 'Status changes for your applications', default: true },
                { label: 'Interview Scheduled', desc: 'When an interview is set for you', default: true },
                { label: 'New Job Matches', desc: 'Jobs matching your skills and preferences', default: true },
                { label: 'Profile Views', desc: 'When a recruiter views your profile', default: false },
                { label: 'Platform Updates', desc: 'New features and announcements', default: false },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-bg-elevated border border-border-default">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{item.label}</p>
                    <p className="text-xs text-text-muted">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer">
                    <input type="checkbox" defaultChecked={item.default} className="sr-only peer" />
                    <div className="w-10 h-5 bg-bg-overlay rounded-full peer-checked:bg-brand-indigo transition-colors" />
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
                  </label>
                </div>
              ))}
              <Button onClick={handleSave} loading={saving} className="w-full">Save Preferences</Button>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="glass-card p-6 space-y-4">
              <h2 className="text-base font-semibold mb-4">Privacy & Safety</h2>
              {[
                { label: 'Profile Visibility', desc: 'Allow recruiters to find your profile', default: true },
                { label: 'Show Salary Expectations', desc: 'Display your expected salary to employers', default: false },
                { label: 'Anonymous Mode', desc: 'Hide your name from employers until you apply', default: false },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-bg-elevated border border-border-default">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{item.label}</p>
                    <p className="text-xs text-text-muted">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer">
                    <input type="checkbox" defaultChecked={item.default} className="sr-only peer" />
                    <div className="w-10 h-5 bg-bg-overlay rounded-full peer-checked:bg-brand-indigo transition-colors" />
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
                  </label>
                </div>
              ))}
              <div className="pt-4 border-t border-border-subtle">
                <h3 className="text-sm font-semibold text-error mb-2">Danger Zone</h3>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-error border border-error/30 hover:bg-error/10 transition-all">
                  <Trash2 className="w-4 h-4" />
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
