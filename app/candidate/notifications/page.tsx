'use client';

import { useState } from 'react';
import { Bell, Briefcase, Calendar, Star, MessageSquare, Zap, CheckCheck, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { NOTIFICATIONS } from '@/lib/data/mock-data';
import { timeAgo } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { NotificationType } from '@/lib/types';

const TYPE_CONFIG: Record<NotificationType, { icon: React.ElementType; color: string; bg: string }> = {
  application_update: { icon: Briefcase, color: 'text-brand-indigo', bg: 'bg-brand-indigo/15' },
  interview_scheduled: { icon: Calendar, color: 'text-brand-violet', bg: 'bg-brand-violet/15' },
  job_match: { icon: Zap, color: 'text-warning', bg: 'bg-warning/15' },
  profile_view: { icon: Star, color: 'text-success', bg: 'bg-success/15' },
  message: { icon: MessageSquare, color: 'text-brand-blue', bg: 'bg-brand-blue/15' },
  system: { icon: Bell, color: 'text-text-muted', bg: 'bg-bg-elevated' },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold mb-1">Notifications</h1>
          <p className="text-text-secondary text-sm">{unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 text-xs text-brand-indigo hover:text-brand-violet transition-colors">
            <CheckCheck className="w-4 h-4" />
            Mark all read
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map(notif => {
          const config = TYPE_CONFIG[notif.type];
          const Icon = config.icon;
          return (
            <div key={notif.id} className={cn(
              'glass-card p-4 flex items-start gap-4 transition-all',
              !notif.read && 'border-brand-indigo/20 bg-brand-indigo/[0.02]'
            )}>
              <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', config.bg)}>
                <Icon className={cn('w-4 h-4', config.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={cn('text-sm font-medium', !notif.read ? 'text-text-primary' : 'text-text-secondary')}>
                    {notif.title}
                  </p>
                  {!notif.read && <div className="w-2 h-2 rounded-full bg-brand-indigo flex-shrink-0 mt-1.5" />}
                </div>
                <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{notif.message}</p>
                <p className="text-xs text-text-muted mt-1">{timeAgo(notif.createdAt)}</p>
              </div>
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div className="glass-card p-16 text-center">
            <Bell className="w-10 h-10 text-text-muted mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
            <p className="text-text-muted">No notifications at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
