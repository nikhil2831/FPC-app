'use client';

import { useState } from 'react';
import {
  ShoppingCart, TrendingUp, BarChart3, Calendar,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import {
  monthlyRevenue, villageSales, topProducts, dailySales,
  staffPerformance, formatCurrency,
} from '@/lib/demoData';

const chartColors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6'];

export default function SalesPage() {
  const [view, setView] = useState('monthly');

  const totalRevenue = monthlyRevenue.reduce((sum, m) => sum + m.revenue, 0);
  const totalTransactions = monthlyRevenue.reduce((sum, m) => sum + m.sales_count, 0);
  const avgOrderValue = Math.round(totalRevenue / totalTransactions);
  const thisMonthRevenue = monthlyRevenue[monthlyRevenue.length - 1]?.revenue || 0;

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <ShoppingCart className="w-3.5 h-3.5" />
          <span className="text-slate-400">Modules</span>
          <span>/</span>
          <span>Sales Analytics</span>
        </div>
        <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Sales Analytics</h2>
        <p className="text-sm text-slate-400 mt-1">Track daily, monthly, and village-wise sales performance.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7 stagger-children">
        {[
          { label: 'Total Revenue', value: `₹${(totalRevenue / 100000).toFixed(2)}L`, change: '+12.5%', color: 'text-indigo-400' },
          { label: 'This Month', value: `₹${(thisMonthRevenue / 1000).toFixed(1)}K`, change: '+35.6%', color: 'text-emerald-400' },
          { label: 'Total Transactions', value: totalTransactions.toLocaleString('en-IN'), change: '+18%', color: 'text-blue-400' },
          { label: 'Avg Order Value', value: `₹${avgOrderValue.toLocaleString('en-IN')}`, change: '+3.2%', color: 'text-purple-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl hover:border-indigo-500/30 transition-all">
            <div className={`text-2xl font-extrabold tracking-tight ${stat.color}`}>{stat.value}</div>
            <div className="flex items-center justify-between mt-1">
              <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
              <span className="text-[11px] font-semibold text-emerald-400">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Toggle Daily / Monthly */}
      <div className="flex items-center gap-2 mb-5">
        <button
          onClick={() => setView('daily')}
          className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all
            ${view === 'daily'
              ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300'
              : 'border-indigo-500/10 text-slate-500 hover:text-slate-300 hover:border-indigo-500/20'
            }`}
        >
          <Calendar className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
          Daily
        </button>
        <button
          onClick={() => setView('monthly')}
          className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all
            ${view === 'monthly'
              ? 'bg-indigo-500/15 border-indigo-500/40 text-indigo-300'
              : 'border-indigo-500/10 text-slate-500 hover:text-slate-300 hover:border-indigo-500/20'
            }`}
        >
          <BarChart3 className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" />
          Monthly
        </button>
      </div>

      {/* Sales Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">
            {view === 'daily' ? 'Daily Sales (Jul 2026)' : 'Monthly Revenue Trend'}
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            {view === 'daily' ? 'Day-wise sales for current month' : 'Revenue and expenses over 13 months'}
          </p>
          <ResponsiveContainer width="100%" height={300}>
            {view === 'daily' ? (
              <BarChart data={dailySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" />
                <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip
                  contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                  formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Sales']}
                />
                <Bar dataKey="amount" radius={[4, 4, 0, 0]} fill="#6366f1" fillOpacity={0.8} barSize={16} />
              </BarChart>
            ) : (
              <AreaChart data={monthlyRevenue}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
                <Tooltip
                  contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                  formatter={(value, name) => [`₹${value.toLocaleString('en-IN')}`, name === 'revenue' ? 'Revenue' : 'Expenses']}
                />
                <Legend />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorExp)" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Village-wise Sales */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Village-wise Sales</h3>
          <p className="text-xs text-slate-500 mb-5">Total sales contribution by village</p>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={villageSales} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="village" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} width={70} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Sales']}
              />
              <Bar dataKey="sales" radius={[0, 6, 6, 0]} barSize={20}>
                {villageSales.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Staff Performance & Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Staff Performance */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-indigo-500/10">
            <h3 className="text-base font-bold text-slate-100">Staff Performance</h3>
            <p className="text-xs text-slate-500 mt-0.5">Field officer sales comparison</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50">
                <tr>
                  <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Staff</th>
                  <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Total Sales</th>
                  <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Transactions</th>
                  <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Farmers</th>
                </tr>
              </thead>
              <tbody>
                {staffPerformance.map((s, i) => (
                  <tr key={i} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03] transition-colors">
                    <td className="px-6 py-4">
                      <div className="text-[13px] font-medium text-slate-300">{s.name}</div>
                      <div className="text-[11px] text-slate-500">{s.role}</div>
                    </td>
                    <td className="px-6 py-4 text-right text-[13px] font-semibold text-slate-200 font-mono">
                      ₹{(s.sales / 100000).toFixed(2)}L
                    </td>
                    <td className="px-6 py-4 text-right text-[13px] text-slate-400">{s.transactions}</td>
                    <td className="px-6 py-4 text-right text-[13px] text-slate-400">{s.farmers_served}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Products Table */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
          <div className="px-6 py-5 border-b border-indigo-500/10">
            <h3 className="text-base font-bold text-slate-100">Top Products</h3>
            <p className="text-xs text-slate-500 mt-0.5">Best selling products by revenue</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50">
                <tr>
                  <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">#</th>
                  <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Revenue</th>
                  <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Qty</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((p, i) => (
                  <tr key={i} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03] transition-colors">
                    <td className="px-6 py-3.5 text-[13px] text-slate-500 font-mono">{i + 1}</td>
                    <td className="px-6 py-3.5 text-[13px] text-slate-300 font-medium">{p.name}</td>
                    <td className="px-6 py-3.5 text-right text-[13px] font-semibold text-slate-200 font-mono">
                      ₹{(p.total_sold / 1000).toFixed(1)}K
                    </td>
                    <td className="px-6 py-3.5 text-right text-[13px] text-slate-400">{p.quantity.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
