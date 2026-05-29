'use client';

import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area, CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts';
import { Badge } from '@/components/ui/Badge';
import { RECRUITER_ANALYTICS } from '@/lib/data/mock-data';

const COLORS = ['#6366F1', '#8B5CF6', '#3B82F6', '#10B981'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 shadow-glass text-xs">
        <p className="text-text-muted mb-1">{label}</p>
        <p className="font-semibold text-brand-indigo">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold mb-1">Reports & Analytics</h1>
        <p className="text-text-secondary text-sm">Insights into your hiring performance</p>
      </div>

      {/* KPI Summary */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Offer Acceptance Rate', value: `${RECRUITER_ANALYTICS.offerAcceptanceRate}%`, sub: 'Industry avg: 75%', color: 'text-success' },
          { label: 'Avg Time to Hire', value: `${RECRUITER_ANALYTICS.averageTimeToHire} days`, sub: 'Industry avg: 35 days', color: 'text-brand-indigo' },
          { label: 'Total Hired', value: RECRUITER_ANALYTICS.hiredCandidates, sub: 'This quarter', color: 'text-text-primary' },
          { label: 'Pipeline Health', value: '94%', sub: 'Above average', color: 'text-success' },
        ].map(kpi => (
          <div key={kpi.label} className="glass-card p-5">
            <p className="text-xs text-text-muted mb-2">{kpi.label}</p>
            <p className={`text-2xl font-display font-bold mb-1 ${kpi.color}`}>{kpi.value}</p>
            <p className="text-xs text-text-muted">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-semibold">Applications Over Time</h3>
            <Badge variant="ghost" size="sm">Last 5 weeks</Badge>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={RECRUITER_ANALYTICS.applicationsOverTime}>
              <defs>
                <linearGradient id="reportGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E1E35" />
              <XAxis dataKey="date" stroke="#60608A" tick={{ fontSize: 10 }} tickFormatter={v => v.slice(5)} />
              <YAxis stroke="#60608A" tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="count" stroke="#6366F1" fill="url(#reportGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-5">
          <h3 className="text-base font-semibold mb-5">Application Sources</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={RECRUITER_ANALYTICS.topSources}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                dataKey="count"
                nameKey="source"
              >
                {RECRUITER_ANALYTICS.topSources.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1A1A2E', border: '1px solid #252545', borderRadius: '12px', fontSize: '12px' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#A0A0C0' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hiring Pipeline */}
      <div className="glass-card p-5">
        <h3 className="text-base font-semibold mb-5">Hiring Pipeline Funnel</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={RECRUITER_ANALYTICS.applicationsByStage}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E1E35" />
            <XAxis dataKey="stage" stroke="#60608A" tick={{ fontSize: 11 }} />
            <YAxis stroke="#60608A" tick={{ fontSize: 11 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} fill="url(#barGrad2)">
              <defs>
                <linearGradient id="barGrad2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
