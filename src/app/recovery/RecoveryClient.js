'use client';

import { useState, useEffect } from 'react';
import { CreditCard, AlertTriangle, CheckCircle, Clock, Search, IndianRupee, ChevronLeft, ChevronRight } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

export default function RecoveryClient({ 
  recovery,
  totalDue,
  totalPaid,
  totalBalance,
  overdueBalance,
  statusData,
  agingBuckets,
  totalRows,
  currentPage,
  limit,
  currentSearch,
  currentStatus 
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(currentSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(currentSearch);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Update URL on filter changes
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    let changed = false;

    if (debouncedSearch !== currentSearch) {
      if (debouncedSearch) params.set('search', debouncedSearch);
      else params.delete('search');
      params.set('page', '1');
      changed = true;
    }

    if (changed) {
      router.push(`${pathname}?${params.toString()}`);
    }
  }, [debouncedSearch, currentSearch, pathname, router, searchParams]);

  useEffect(() => {
    if (currentSearch !== debouncedSearch) {
      setSearchQuery(currentSearch);
      setDebouncedSearch(currentSearch);
    }
  }, [currentSearch]);

  const handleStatusChange = (status) => {
    const params = new URLSearchParams(searchParams.toString());
    if (status !== 'all') params.set('status', status);
    else params.delete('status');
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  const recoveryRate = totalDue > 0 ? ((totalPaid / totalDue) * 100).toFixed(1) : 0;
  const totalPages = Math.ceil(totalRows / limit) || 1;
  const startIndex = (currentPage - 1) * limit;

  return (
    <div className="animate-fade-in-up">
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <CreditCard className="w-3.5 h-3.5" />
          <span className="text-slate-400">Modules</span>
          <span>/</span>
          <span>Recovery Dashboard</span>
        </div>
        <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Recovery Dashboard</h2>
        <p className="text-sm text-slate-400 mt-1">Track payment collections, overdue amounts, and aging analysis from Sales Data.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-7 stagger-children">
        {[
          { label: 'Total Invoiced', value: `₹${(totalDue / 100000).toFixed(2)}L`, icon: IndianRupee, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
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
                <Tooltip contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }} />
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

        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Aging Analysis</h3>
          <p className="text-xs text-slate-500 mb-5">Overdue amounts by invoice age</p>
          <div className="grid grid-cols-2 gap-4">
            {agingBuckets.map((bucket) => (
              <div key={bucket.label} className="bg-slate-800/40 rounded-xl p-4 text-center">
                <div className={`text-xl font-extrabold tracking-tight ${bucket.color}`}>
                  ₹{(bucket.amount / 1000).toFixed(1)}K
                </div>
                <div className="text-[11px] text-slate-500 uppercase tracking-wider mt-1">{bucket.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{bucket.count} invoices</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3.5 py-2">
            <Search className="w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by farmer or village..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-slate-200 text-[13px] w-48"
            />
          </div>
          {['all', 'Pending', 'Partial', 'Paid'].map(status => (
            <button
              key={status}
              onClick={() => handleStatusChange(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                ${currentStatus === status
                  ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300'
                  : 'border-indigo-500/10 text-slate-500 hover:text-slate-300'
                }`}
            >
              {status === 'all' ? 'All' : status}
            </button>
          ))}
        </div>
        <div className="text-[13px] text-slate-400">
          Showing {totalRows === 0 ? 0 : startIndex + 1}-{Math.min(startIndex + limit, totalRows)} of {totalRows} records
        </div>
      </div>

      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-12">S.No</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Farmer</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Village</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Total Due</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Paid</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Balance</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {recovery.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-5 py-8 text-center text-sm text-slate-500">
                    No recovery records found matching your filters.
                  </td>
                </tr>
              ) : (
                recovery.map((rec, idx) => (
                  <tr key={rec.id} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03]">
                    <td className="px-5 py-3 text-[13px] text-slate-400 font-mono">{startIndex + idx + 1}</td>
                    <td className="px-5 py-3 text-[13px] font-medium text-slate-300">{rec.farmer || '-'}</td>
                    <td className="px-5 py-3 text-[13px] text-slate-400">{rec.village || '-'}</td>
                    <td className="px-5 py-3 text-right text-[13px] text-slate-300 font-mono">₹{Number(rec.total_due).toLocaleString('en-IN')}</td>
                    <td className="px-5 py-3 text-right text-[13px] text-emerald-400 font-mono font-semibold">₹{Number(rec.paid).toLocaleString('en-IN')}</td>
                    <td className={`px-5 py-3 text-right text-[13px] font-mono font-bold ${Number(rec.balance) > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
                      ₹{Number(rec.balance).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider
                        ${rec.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                          rec.status === 'Partial' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                          'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                        }`}>
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="px-5 py-3 bg-slate-900/40 border-t border-indigo-500/15 flex items-center justify-between">
            <div className="text-[12px] text-slate-400">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-1.5 rounded-md bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-md bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
