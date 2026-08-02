'use client';

import { useState, useMemo } from 'react';
import {
  Package, AlertTriangle, CheckCircle, Clock, XCircle, Search,
} from 'lucide-react';
import {
  BarChart, Bar, Cell, PieChart, Pie,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { inventory, products, productCategories } from '@/lib/demoData';

const chartColors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

export default function InventoryPage() {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Enrich inventory data
  const enrichedInventory = useMemo(() => {
    const now = new Date();
    return inventory.map((inv) => {
      const product = products.find(p => p.id === inv.product_id);
      const category = productCategories.find(c => c.id === product?.category_id);
      const expiryDate = new Date(inv.expiry_date);
      const daysToExpiry = Math.ceil((expiryDate - now) / (1000 * 60 * 60 * 24));
      const stockValue = (product?.price || 0) * inv.quantity;

      let stockStatus = 'normal';
      let expiryStatus = 'safe';

      if (daysToExpiry <= 0) expiryStatus = 'expired';
      else if (daysToExpiry <= 90) expiryStatus = 'warning';
      else if (daysToExpiry <= 180) expiryStatus = 'caution';

      if (inv.quantity <= 10) stockStatus = 'critical';
      else if (inv.quantity <= 30) stockStatus = 'low';
      else if (inv.quantity >= 500) stockStatus = 'excess';

      return {
        ...inv,
        product_name: product?.name || 'Unknown',
        category_name: category?.name || 'Unknown',
        category_id: product?.category_id,
        unit: product?.unit || '',
        price: product?.price || 0,
        brand: product?.brand || '',
        stock_value: stockValue,
        days_to_expiry: daysToExpiry,
        expiry_status: expiryStatus,
        stock_status: stockStatus,
      };
    });
  }, []);

  const filtered = useMemo(() => {
    return enrichedInventory.filter(inv => {
      const matchesCategory = categoryFilter === 'all' || inv.category_id === parseInt(categoryFilter);
      const matchesSearch = inv.product_name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [enrichedInventory, categoryFilter, searchQuery]);

  // Stats
  const totalValue = enrichedInventory.reduce((sum, inv) => sum + inv.stock_value, 0);
  const totalItems = enrichedInventory.length;
  const criticalCount = enrichedInventory.filter(inv => inv.stock_status === 'critical' || inv.stock_status === 'low').length;
  const expiredCount = enrichedInventory.filter(inv => inv.expiry_status === 'expired' || inv.expiry_status === 'warning').length;

  // Category-wise stock value
  const categoryData = productCategories.map(cat => {
    const catItems = enrichedInventory.filter(inv => inv.category_id === cat.id);
    return {
      name: cat.name,
      value: catItems.reduce((sum, inv) => sum + inv.stock_value, 0),
      count: catItems.length,
    };
  });

  // Stock classification
  const stockClassification = [
    { name: 'Fast Moving', value: enrichedInventory.filter(i => i.quantity >= 100).length, color: '#10b981' },
    { name: 'Normal', value: enrichedInventory.filter(i => i.quantity >= 30 && i.quantity < 100).length, color: '#6366f1' },
    { name: 'Slow Moving', value: enrichedInventory.filter(i => i.quantity >= 10 && i.quantity < 30).length, color: '#f59e0b' },
    { name: 'Dead Stock', value: enrichedInventory.filter(i => i.quantity < 10).length, color: '#ef4444' },
  ];

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <Package className="w-3.5 h-3.5" />
          <span className="text-slate-400">Modules</span>
          <span>/</span>
          <span>Inventory Intelligence</span>
        </div>
        <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Inventory Intelligence</h2>
        <p className="text-sm text-slate-400 mt-1">Stock levels, expiry alerts, and inventory classification.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7 stagger-children">
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl hover:border-indigo-500/30 transition-all">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Package className="w-5 h-5 text-indigo-400" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-indigo-400">₹{(totalValue / 100000).toFixed(2)}L</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">Total Stock Value</div>
        </div>
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl hover:border-indigo-500/30 transition-all">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-emerald-400">{totalItems}</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">Stock Items</div>
        </div>
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl hover:border-indigo-500/30 transition-all">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-amber-400">{criticalCount}</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">Low Stock Alerts</div>
        </div>
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl hover:border-indigo-500/30 transition-all">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-red-400">{expiredCount}</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">Expiry Alerts</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
        {/* Category-wise Stock Value */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Category-wise Stock Value</h3>
          <p className="text-xs text-slate-500 mb-5">Value distribution across product categories</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Stock Value']}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                {categoryData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stock Classification */}
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Stock Classification</h3>
          <p className="text-xs text-slate-500 mb-5">Items classified by movement speed</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={stockClassification} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value" stroke="none">
                {stockClassification.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }}
                formatter={(value, name) => [`${value} items`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-3">
            {stockClassification.map(s => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <span className="text-slate-400">{s.name}</span>
                <span className="text-slate-500 ml-auto font-mono">{s.value}</span>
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
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-slate-200 text-[13px] w-48 placeholder:text-slate-600"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3 py-2 text-slate-200 text-[13px] cursor-pointer focus:border-indigo-500/40 outline-none appearance-none pr-8"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
        >
          <option value="all" className="bg-slate-900">All Categories</option>
          {productCategories.map(c => (
            <option key={c.id} value={c.id} className="bg-slate-900">{c.name}</option>
          ))}
        </select>
      </div>

      {/* Inventory Table */}
      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Qty</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Value</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Batch</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Expiry</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv) => (
                <tr key={inv.id} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03] transition-colors">
                  <td className="px-5 py-3">
                    <div className="text-[13px] font-medium text-slate-300">{inv.product_name}</div>
                    <div className="text-[11px] text-slate-500">{inv.brand} · {inv.unit}</div>
                  </td>
                  <td className="px-5 py-3 text-[13px] text-slate-400">{inv.category_name}</td>
                  <td className={`px-5 py-3 text-right text-[13px] font-mono font-semibold
                    ${inv.stock_status === 'critical' ? 'text-red-400' :
                      inv.stock_status === 'low' ? 'text-amber-400' : 'text-slate-200'
                    }`}>
                    {inv.quantity}
                  </td>
                  <td className="px-5 py-3 text-right text-[13px] text-slate-300 font-mono">
                    ₹{inv.stock_value.toLocaleString('en-IN')}
                  </td>
                  <td className="px-5 py-3 text-[12px] text-slate-500 font-mono">{inv.batch_no}</td>
                  <td className="px-5 py-3 text-[12px] text-slate-500">{inv.expiry_date}</td>
                  <td className="px-5 py-3">
                    {inv.expiry_status === 'expired' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/10 text-red-400 border border-red-500/30 uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-current" /> Expired
                      </span>
                    ) : inv.expiry_status === 'warning' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-current" /> Expiring
                      </span>
                    ) : inv.stock_status === 'critical' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/10 text-red-400 border border-red-500/30 uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-current" /> Low
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-current" /> OK
                      </span>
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
