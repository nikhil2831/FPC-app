'use client';

import {
  Users, IndianRupee, ShoppingCart, TrendingUp, TrendingDown,
  Package, CreditCard, ArrowUpRight, ArrowDownRight, Wheat,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const chartColors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899', '#14b8a6'];

export default function DashboardClient({
  kpiData,
  monthlyRevenue,
  villageSales,
  topProducts,
  cropDistribution,
  recentTransactions
}) {
  
  // Format KPIs for the UI
  const kpis = [
    {
      label: 'Active Farmers',
      value: kpiData.activeFarmers.toString(),
      change: '+8%', // Keeping trend static for now unless we calculate it
      trend: 'up',
      icon: Users,
      iconBg: 'bg-indigo-500/10',
      iconColor: 'text-indigo-400',
    },
    {
      label: 'Total Revenue',
      value: '₹' + (Number(kpiData.totalRevenue) >= 100000 ? (Number(kpiData.totalRevenue) / 100000).toFixed(2) + 'L' : Number(kpiData.totalRevenue).toLocaleString('en-IN')),
      change: '+12.5%',
      trend: 'up',
      icon: IndianRupee,
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-400',
    },
    {
      label: 'Monthly Sales',
      value: '₹' + Number(kpiData.monthlySales).toLocaleString('en-IN'),
      change: '+35.6%',
      trend: 'up',
      icon: ShoppingCart,
      iconBg: 'bg-blue-500/10',
      iconColor: 'text-blue-400',
    },
    {
      label: 'Recovery Rate',
      value: kpiData.recoveryRate + '%',
      change: '-2.1%',
      trend: 'down',
      icon: CreditCard,
      iconBg: 'bg-amber-500/10',
      iconColor: 'text-amber-400',
    },
    {
      label: 'Inventory Value',
      value: '₹' + (Number(kpiData.inventoryValue) >= 100000 ? (Number(kpiData.inventoryValue) / 100000).toFixed(2) + 'L' : Number(kpiData.inventoryValue).toLocaleString('en-IN')),
      change: '+5.3%',
      trend: 'up',
      icon: Package,
      iconBg: 'bg-purple-500/10',
      iconColor: 'text-purple-400',
    },
    {
      label: 'Gross Margin',
      value: kpiData.grossMargin + '%',
      change: '+1.2%',
      trend: 'up',
      icon: TrendingUp,
      iconBg: 'bg-teal-500/10',
      iconColor: 'text-teal-400',
    },
  ];

  return (
    <div className="animate-fade-in-up">
      {/* Page Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <Wheat className="w-3.5 h-3.5" />
          <span className="text-slate-400">Krishi OS</span>
          <span>/</span>
          <span>Dashboard</span>
        </div>
        <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">
          Dashboard Overview
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Welcome back, Rajesh. Here&apos;s what&apos;s happening with your FPC today (Live Data).
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-7 stagger-children">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl transition-all duration-250 hover:border-indigo-500/30 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] group relative overflow-hidden"
            >
              {/* Top glow bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 via-purple-500 to-violet-400 opacity-0 group-hover:opacity-100 transition-opacity duration-250" />

              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${kpi.iconBg}`}>
                  <Icon className={`w-5 h-5 ${kpi.iconColor}`} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full
                  ${kpi.trend === 'up'
                    ? 'text-emerald-400 bg-emerald-500/10'
                    : 'text-red-400 bg-red-500/10'
                  }`}>
                  {kpi.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {kpi.change}
                </div>
              </div>
              <div className="text-[26px] font-extrabold text-slate-100 tracking-tight leading-none mb-1">
                {kpi.value}
              </div>
              <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">
                {kpi.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
        {/* Revenue Trend */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl transition-all hover:border-indigo-500/30">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-slate-100 tracking-tight">Revenue Trend</h3>
              <p className="text-xs text-slate-500 mt-0.5">Monthly revenue over the last 12 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9', fontWeight: 600 }}
                formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Village-wise Sales */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl transition-all hover:border-indigo-500/30">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-bold text-slate-100 tracking-tight">Village-wise Sales</h3>
              <p className="text-xs text-slate-500 mt-0.5">Total sales by village</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={villageSales} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" horizontal={false} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <YAxis type="category" dataKey="village" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} width={70} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9', fontWeight: 600 }}
                formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Sales']}
              />
              <Bar dataKey="sales" radius={[0, 6, 6, 0]} barSize={20}>
                {villageSales.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-7">
        {/* Top Products */}
        <div className="lg:col-span-2 bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl transition-all hover:border-indigo-500/30">
          <div className="mb-5">
            <h3 className="text-base font-bold text-slate-100 tracking-tight">Top Products</h3>
            <p className="text-xs text-slate-500 mt-0.5">Best selling products by revenue</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} angle={-20} textAnchor="end" height={60} interval={0} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                labelStyle={{ color: '#f1f5f9', fontWeight: 600 }}
                formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Total Sold']}
              />
              <Bar dataKey="total_sold" radius={[6, 6, 0, 0]} barSize={32}>
                {topProducts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Crop Distribution */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl transition-all hover:border-indigo-500/30">
          <div className="mb-5">
            <h3 className="text-base font-bold text-slate-100 tracking-tight">Crop Distribution</h3>
            <p className="text-xs text-slate-500 mt-0.5">Farmers by crop type (%)</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={cropDistribution}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {cropDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                formatter={(value, name) => [`${value}%`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 mt-2">
            {cropDistribution.map((crop) => (
              <div key={crop.name} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: crop.color }} />
                <span className="text-slate-400 truncate">{crop.name}</span>
                <span className="text-slate-500 ml-auto">{crop.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-5 border-b border-indigo-500/10">
          <div>
            <h3 className="text-base font-bold text-slate-100">Recent Transactions</h3>
            <p className="text-xs text-slate-500 mt-0.5">Latest sales activity</p>
          </div>
          <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
            View All →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Farmer</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Mode</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx, i) => (
                <tr key={tx.id} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03] transition-colors">
                  <td className="px-6 py-3.5 text-[13px] text-slate-300 font-medium">{tx.farmer}</td>
                  <td className="px-6 py-3.5 text-[13px] text-slate-400">{tx.product}</td>
                  <td className="px-6 py-3.5 text-[13px] text-slate-200 font-semibold text-right font-mono">
                    ₹{Number(tx.amount).toLocaleString('en-IN')}
                  </td>
                  <td className="px-6 py-3.5 text-[13px] text-slate-500">{tx.date}</td>
                  <td className="px-6 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider
                      ${tx.mode === 'Cash' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                        tx.mode === 'UPI' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {tx.mode}
                    </span>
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
