'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Building2, Users, Bell, Save, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { COMPANIES } from '@/lib/data/mock-data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const TABS = [
  { id: 'company', label: 'Company Info', icon: Building2 },
  { id: 'team', label: 'Team Members', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

const company = COMPANIES[2];

const TEAM = [
  { name: 'Sarah Chen', role: 'Head of Recruiting', avatar: 'https://ui-avatars.com/api/?name=Sarah+Chen&background=6366F1&color=fff&size=64&bold=true', joined: 'Jan 2024' },
  { name: 'James Wilson', role: 'Senior Recruiter', avatar: 'https://ui-avatars.com/api/?name=James+Wilson&background=8B5CF6&color=fff&size=64&bold=true', joined: 'Mar 2024' },
  { name: 'Mike Johnson', role: 'Talent Coordinator', avatar: 'https://ui-avatars.com/api/?name=Mike+Johnson&background=3B82F6&color=fff&size=64&bold=true', joined: 'Jun 2024' },
];

export default function RecruiterSettingsPage() {
  const [activeTab, setActiveTab] = useState('company');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setSaving(false);
    toast.success('Settings saved!');
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold mb-1">Settings</h1>
        <p className="text-text-secondary text-sm">Manage your recruiter account and company settings</p>
      </div>

      <div className="flex gap-6">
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
              <Icon className="w-4 h-4" />{label}
            </button>
          ))}
        </aside>

        <div className="flex-1">
          {activeTab === 'company' && (
            <div className="glass-card p-6 space-y-5">
              <h2 className="text-base font-semibold">Company Information</h2>
              <div className="flex items-center gap-4">
                <Image src={company.logo} alt={company.name} width={56} height={56} className="rounded-xl" />
                <Button variant="secondary" size="sm">Update Logo</Button>
              </div>
              <Input label="Company Name" id="cname" defaultValue={company.name} />
              <Input label="Website" id="website" type="url" defaultValue={company.website} />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Industry" id="industry" defaultValue={company.industry} />
                <Input label="Company Size" id="size" defaultValue={company.size} />
              </div>
              <Input label="Location" id="location" defaultValue={company.location} />
              <Textarea label="Company Description" id="desc" defaultValue={company.description} rows={4} />
              <Button onClick={handleSave} loading={saving} className="w-full">
                <Save className="w-4 h-4" />Save Changes
              </Button>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="glass-card p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">Team Members</h2>
                <Button size="sm"><Plus className="w-4 h-4" />Invite</Button>
              </div>
              <div className="space-y-3">
                {TEAM.map(member => (
                  <div key={member.name} className="flex items-center gap-3 p-3 rounded-xl bg-bg-elevated border border-border-default">
                    <Image src={member.avatar} alt={member.name} width={36} height={36} className="rounded-xl flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-text-primary">{member.name}</p>
                      <p className="text-xs text-text-muted">{member.role} · Joined {member.joined}</p>
                    </div>
                    <button className="p-1.5 rounded-lg text-error hover:bg-error/10 transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="glass-card p-6 space-y-4">
              <h2 className="text-base font-semibold">Notification Preferences</h2>
              {[
                { label: 'New Applications', desc: 'Get notified when someone applies to your jobs', default: true },
                { label: 'Interview Reminders', desc: 'Reminders before scheduled interviews', default: true },
                { label: 'Candidate Messages', desc: 'When candidates send messages', default: true },
                { label: 'Weekly Report', desc: 'Weekly hiring performance summary', default: false },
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
        </div>
      </div>
    </div>
  );
}
