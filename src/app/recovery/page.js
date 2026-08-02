'use client';

import { useState, useMemo } from 'react';
import {
  CreditCard, AlertTriangle, CheckCircle, Clock, MessageCircle,
  Phone, Search, Filter, IndianRupee,
} from 'lucide-react';
import {
  BarChart, Bar, Cell, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { recoveryData, formatCurrency } from '@/lib/demoData';

export default function RecoveryPage() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return recoveryData.filter(r => {
      const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
      const matchesSearch = r.farmer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.village.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [statusFilter, searchQuery]);

  // Summary stats
  const totalDue = recoveryData.reduce((sum, r) => sum + r.total_due, 0);
  const totalPaid = recoveryData.reduce((sum, r) => sum + r.paid, 0);
  const totalBalance = recoveryData.reduce((sum, r) => sum + r.balance, 0);
  const overdueBalance = recoveryData.filter(r => r.status === 'Overdue').reduce((sum, r) => sum + r.balance, 0);
  const recoveryRate = totalDue > 0 ? ((totalPaid / totalDue) * 100).toFixed(1) : 0;

  // Status counts
  const statusData = [
    { name: 'Paid', value: recoveryData.filter(r => r.status === 'Paid').length, color: '#10b981' },
    { name: 'Partial', value: recoveryData.filter(r => r.status === 'Partial').length, color: '#f59e0b' },
    { name: 'Overdue', value: recoveryData.filter(r => r.status === 'Overdue').length, color: '#ef4444' },
    { name: 'Pending', value: recoveryData.filter(r => r.status === 'Pending').length, color: '#3b82f6' },
  ];

  // Aging buckets (for overdue)
  const now = new Date();
  const agingBuckets = useMemo(() => {
    const overdue = recoveryData.filter(r => r.status === 'Overdue' || r.status === 'Partial');
    const buckets = [
      { label: '0-30 Days', min: 0, max: 30, amount: 0, count: 0, color: 'text-blue-400' },
      { label: '30-90 Days', min: 30, max: 90, amount: 0, count: 0, color: 'text-amber-400' },
      { label: '90-180 Days', min: 90, max: 180, amount: 0, count: 0, color: 'text-orange-400' },
      { label: '180+ Days', min: 180, max: 9999, amount: 0, count: 0, color: 'text-red-400' },
    ];
    overdue.forEach(r => {
      const dueDate = new Date(r.due_date);
      const daysOverdue = Math.max(0, Math.ceil((now - dueDate) / (1000 * 60 * 60 * 24)));
      const bucket = buckets.find(b => daysOverdue >= b.min && daysOverdue < b.max);
      if (bucket) {
        bucket.amount += r.balance;
        bucket.count += 1;
      }
    });
    return buckets;
  }, []);

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <CreditCard className="w-3.5 h-3.5" />
          <span className="text-slate-400">Modules</span>
          <span>/</span>
          <span>Recovery Dashboard</span>
        </div>
        <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Recovery Dashboard</h2>
        <p className="text-sm text-slate-400 mt-1">Track payment collections, overdue amounts, and aging analysis.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-7 stagger-children">
        {[
          { label: 'Total Due', value: `₹${(totalDue / 100000).toFixed(2)}L`, icon: IndianRupee, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { label: 'Collected', value: `₹${(totalPaid / 100000).toFixed(2)}L`, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Pending Balance', value: `₹${(totalBalance / 1000).toFixed(1)}K`, icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Overdue', value: `₹${(overdueBalance / 1000).toFixed(1)}K`, icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
          { label: 'Recovery Rate', value: `${recoveryRate}%`, icon: CreditCard, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl hover:border-indigo-500/30 transition-all">
              <div className={`w-9 h-9 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div className={`text-xl font-extrabold tracking-tight ${stat.color}`}>{stat.value}</div>
              <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts + Aging */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
        {/* Status Distribution */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Recovery Status</h3>
          <p className="text-xs text-slate-500 mb-5">Distribution of payment statuses</p>
          <div className="flex items-center gap-8">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4} dataKey="value" stroke="none">
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                  formatter={(value, name) => [`${value} farmers`, name]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {statusData.map(s => (
                <div key={s.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-sm text-slate-400 flex-1">{s.name}</span>
                  <span className="text-sm text-slate-200 font-bold font-mono">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Aging Buckets */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Aging Analysis</h3>
          <p className="text-xs text-slate-500 mb-5">Overdue amounts by age bucket</p>
          <div className="grid grid-cols-2 gap-4">
            {agingBuckets.map((bucket) => (
              <div key={bucket.label} className="bg-slate-800/40 rounded-xl p-4 text-center">
                <div className={`text-xl font-extrabold tracking-tight ${bucket.color}`}>
                  ₹{(bucket.amount / 1000).toFixed(1)}K
                </div>
                <div className="text-[11px] text-slate-500 uppercase tracking-wider mt-1">{bucket.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{bucket.count} farmers</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex items-center gap-2 bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3.5 py-2 focus-within:border-indigo-500/40 transition-colors">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by farmer or village..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-slate-200 text-[13px] w-48 placeholder:text-slate-600"
          />
        </div>
        {['all', 'Overdue', 'Partial', 'Pending', 'Paid'].map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
              ${statusFilter === status
                ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300'
                : 'border-indigo-500/10 text-slate-500 hover:text-slate-300'
              }`}
          >
            {status === 'all' ? 'All' : status}
            {status !== 'all' && (
              <span className="ml-1.5 text-[10px] opacity-60">
                ({recoveryData.filter(r => r.status === status).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Recovery Table */}
      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Farmer</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Village</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Total Due</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Paid</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Balance</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Due Date</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-5 py-3 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((rec) => (
                <tr key={rec.id} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03] transition-colors">
                  <td className="px-5 py-3 text-[13px] font-medium text-slate-300">{rec.farmer}</td>
                  <td className="px-5 py-3 text-[13px] text-slate-400">{rec.village}</td>
                  <td className="px-5 py-3 text-right text-[13px] text-slate-300 font-mono">
                    ₹{rec.total_due.toLocaleString('en-IN')}
                  </td>
                  <td className="px-5 py-3 text-right text-[13px] text-emerald-400 font-mono font-semibold">
                    ₹{rec.paid.toLocaleString('en-IN')}
                  </td>
                  <td className={`px-5 py-3 text-right text-[13px] font-mono font-bold
                    ${rec.balance > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                    ₹{rec.balance.toLocaleString('en-IN')}
                  </td>
                  <td className="px-5 py-3 text-[12px] text-slate-500">{rec.due_date}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider
                      ${rec.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                        rec.status === 'Overdue' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                        rec.status === 'Partial' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                        'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                      }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {rec.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-center">
                    {rec.status !== 'Paid' && (
                      <button
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium bg-[rgba(37,211,102,0.1)] text-[#25d366] border border-[rgba(37,211,102,0.3)] hover:bg-[#25d366] hover:text-white transition-all"
                        title="Send WhatsApp reminder"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Remind
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
