'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, TrendingUp, BarChart3, ShoppingBag, Users, Wheat, ArrowRight } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartColors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6'];

function formatINR(val) {
  const n = Number(val) || 0;
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000)   return `₹${(n / 100000).toFixed(2)}L`;
  if (n >= 1000)     return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toLocaleString('en-IN')}`;
}

const modules = [
  {
    href: '/sales/input-purchase',
    icon: ShoppingBag,
    label: 'Input Purchase',
    desc: 'Seeds, fertilisers & pesticides procured from suppliers',
    color: 'from-indigo-500 to-violet-500',
    border: 'border-indigo-500/25 hover:border-indigo-500/50',
    glow: 'hover:shadow-indigo-500/10',
    badge: 'bg-indigo-500/15 text-indigo-300',
  },
  {
    href: '/sales/input-sales',
    icon: Users,
    label: 'Input Sales',
    desc: 'Agri-inputs sold to member farmers',
    color: 'from-blue-500 to-cyan-500',
    border: 'border-blue-500/25 hover:border-blue-500/50',
    glow: 'hover:shadow-blue-500/10',
    badge: 'bg-blue-500/15 text-blue-300',
  },
  {
    href: '/sales/output-purchase',
    icon: Wheat,
    label: 'Output Purchase',
    desc: 'Produce procured from farmers — wheat, soy, cotton etc.',
    color: 'from-amber-500 to-orange-500',
    border: 'border-amber-500/25 hover:border-amber-500/50',
    glow: 'hover:shadow-amber-500/10',
    badge: 'bg-amber-500/15 text-amber-300',
  },
  {
    href: '/sales/output-sales',
    icon: TrendingUp,
    label: 'Output Sales',
    desc: 'Produce sold to mandi traders, processors & buyers',
    color: 'from-emerald-500 to-teal-500',
    border: 'border-emerald-500/25 hover:border-emerald-500/50',
    glow: 'hover:shadow-emerald-500/10',
    badge: 'bg-emerald-500/15 text-emerald-300',
  },
];

export default function SalesClient({ monthlyRevenue, villageSales, topProducts }) {
  const totalRevenue        = monthlyRevenue.reduce((s, m) => s + Number(m.revenue || 0), 0);
  const totalTransactions   = monthlyRevenue.reduce((s, m) => s + Number(m.sales_count || 0), 0);
  const avgOrderValue       = totalTransactions > 0 ? Math.round(totalRevenue / totalTransactions) : 0;
  const thisMonthRevenue    = monthlyRevenue[monthlyRevenue.length - 1]?.revenue || 0;

  return (
    <div className="animate-fade-in-up">
      {/* ── Header ──────────────────────────────────── */}
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <ShoppingCart className="w-3.5 h-3.5" />
          <span className="text-slate-400">Modules</span>
          <span>/</span>
          <span>Sales Analytics</span>
        </div>
        <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Sales Analytics</h2>
        <p className="text-sm text-slate-400 mt-1">
          Overview of all sales and procurement activity. Click a module below to explore detailed records.
        </p>
      </div>

      {/* ── KPI Cards ───────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7 stagger-children">
        {[
          { label: 'Total Revenue',       value: formatINR(totalRevenue),                               color: 'text-indigo-400' },
          { label: 'This Month',          value: formatINR(thisMonthRevenue),                           color: 'text-emerald-400' },
          { label: 'Total Transactions',  value: totalTransactions.toLocaleString('en-IN'),            color: 'text-blue-400' },
          { label: 'Avg Order Value',     value: `₹${avgOrderValue.toLocaleString('en-IN')}`,          color: 'text-purple-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl">
            <div className={`text-2xl font-extrabold tracking-tight ${stat.color}`}>{stat.value}</div>
            <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* ── Module Navigation Cards ─────────────────── */}
      <div className="mb-7">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Explore Modules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.href}
                href={mod.href}
                className={`group relative bg-slate-900/60 border ${mod.border} rounded-2xl p-5 backdrop-blur-xl flex flex-col gap-3 transition-all duration-200 hover:bg-slate-800/50 hover:shadow-lg ${mod.glow} no-underline`}
              >
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center shadow-lg shrink-0`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>

                {/* Label + Desc */}
                <div className="flex-1">
                  <div className="text-[14px] font-bold text-slate-100 mb-1">{mod.label}</div>
                  <div className="text-[12px] text-slate-500 leading-relaxed">{mod.desc}</div>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${mod.badge}`}>
                    View Records
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-slate-300 group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* ── Charts ──────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Monthly Revenue Trend</h3>
          <p className="text-xs text-slate-500 mb-5">Input sales revenue over time</p>
          <ResponsiveContainer width="100%" height={270}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Village-wise Sales</h3>
          <p className="text-xs text-slate-500 mb-5">Top villages by revenue</p>
          <ResponsiveContainer width="100%" height={270}>
            <BarChart data={villageSales} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="village" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} width={70} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Sales']}
              />
              <Bar dataKey="sales" radius={[0, 6, 6, 0]} barSize={18}>
                {villageSales.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Top Products Table ───────────────────────── */}
      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-indigo-500/10">
          <h3 className="text-base font-bold text-slate-100">Top Products by Revenue</h3>
          <p className="text-xs text-slate-500 mt-0.5">Best selling agri-inputs by total revenue</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">#</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Revenue</th>
                <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Qty (Packets)</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={i} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03]">
                  <td className="px-6 py-3.5 text-[13px] text-slate-500 font-mono">{i + 1}</td>
                  <td className="px-6 py-3.5 text-[13px] text-slate-300 font-medium">{p.name}</td>
                  <td className="px-6 py-3.5 text-right text-[13px] font-semibold text-slate-200 font-mono">
                    {formatINR(p.total_sold)}
                  </td>
                  <td className="px-6 py-3.5 text-right text-[13px] text-slate-400">{Number(p.quantity || 0).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
