'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowLeftRight } from 'lucide-react';

/**
 * Converts a DB financial_year string like "23-24" to display format "FY 23-24"
 */
export function formatFY(fy) {
  if (!fy) return '';
  // If it already starts with FY, return as is
  if (fy.toUpperCase().startsWith('FY')) return fy;
  return `FY ${fy}`;
}

/**
 * Formats a number as Indian currency (₹)
 */
export function formatINR(val) {
  const n = Number(val) || 0;
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000)   return `₹${(n / 100000).toFixed(2)}L`;
  if (n >= 1000)     return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n.toLocaleString('en-IN')}`;
}

/**
 * Formats date string to DD/MM/YYYY
 */
export function formatDate(val) {
  if (!val) return '—';
  const d = new Date(val);
  if (isNaN(d.getTime())) return val;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/**
 * Hook: fetches paginated data from a sales API endpoint
 */
export function useSalesData(endpoint) {
  const [fy, setFy]         = useState('all');
  const [product, setProduct] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage]     = useState(1);
  const [data, setData]     = useState([]);
  const [summary, setSummary] = useState({});
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1, page: 1 });
  const [fyList, setFyList] = useState([]);
  const [productList, setProductList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  const fetchData = useCallback(async (resetPage = false) => {
    setLoading(true);
    setError(null);
    const currentPage = resetPage ? 1 : page;
    if (resetPage) setPage(1);

    try {
      const params = new URLSearchParams({
        fy,
        product,
        search,
        page: currentPage,
        limit: 20,
      });
      const res = await fetch(`${endpoint}?${params}`);
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const json = await res.json();
      setData(json.data || []);
      setSummary(json.summary || {});
      setPagination(json.pagination || { total: 0, totalPages: 1, page: 1 });
      if (json.filters?.fyList?.length)      setFyList(json.filters.fyList);
      if (json.filters?.productList?.length) setProductList(json.filters.productList);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [endpoint, fy, product, search, page]);

  // Fetch when page changes
  useEffect(() => { fetchData(false); }, [page]);

  // Reset page and fetch when filters change
  useEffect(() => { fetchData(true); }, [fy, product, search]);

  return {
    data, summary, pagination, fyList, productList,
    loading, error,
    fy, setFy,
    product, setProduct,
    search, setSearch,
    page, setPage,
  };
}

/* ── Shared UI Components ─────────────────────────────────── */

export function FilterBar({ fyList, productList, fy, setFy, product, setProduct, search, setSearch, productLabel = 'Product' }) {
  return (
    <div className="flex flex-wrap gap-3 mb-5">
      {/* Search */}
      <div className="relative flex-1 min-w-[180px]">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full pl-9 pr-4 py-2 bg-slate-900/60 border border-indigo-500/20 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
        />
      </div>

      {/* FY Filter */}
      <select
        value={fy}
        onChange={e => setFy(e.target.value)}
        className="px-3 py-2 bg-slate-900/60 border border-indigo-500/20 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 cursor-pointer transition-colors min-w-[130px]"
      >
        <option value="all">All FY</option>
        {fyList.map(f => (
          <option key={f} value={f}>{formatFY(f)}</option>
        ))}
      </select>

      {/* Product Filter */}
      <select
        value={product}
        onChange={e => setProduct(e.target.value)}
        className="px-3 py-2 bg-slate-900/60 border border-indigo-500/20 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 cursor-pointer transition-colors min-w-[150px] max-w-[240px]"
      >
        <option value="all">All {productLabel}s</option>
        {productList.map(p => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>
    </div>
  );
}

export function SummaryCards({ cards }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5 stagger-children">
      {cards.map((card, i) => (
        <div key={i} className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-4 backdrop-blur-xl">
          <div className={`text-xl font-extrabold tracking-tight ${card.color || 'text-indigo-400'}`}>{card.value}</div>
          <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1">{card.label}</div>
        </div>
      ))}
    </div>
  );
}

export function TableScrollHeader({ title, count, totalColumns, onScrollLeft, onScrollRight }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
      <div>
        <h3 className="text-base font-bold text-slate-100">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{count}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[11px] font-medium text-indigo-300 bg-indigo-500/10 px-3 py-1.5 rounded-lg border border-indigo-500/20 flex items-center gap-1.5">
          <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-400" />
          {totalColumns} Columns
        </span>
        <button
          onClick={onScrollLeft}
          className="p-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 hover:text-white transition-colors"
          title="Scroll Left"
          type="button"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={onScrollRight}
          className="p-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 text-indigo-300 hover:text-white transition-colors"
          title="Scroll Right"
          type="button"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export function Pagination({ pagination, page, setPage }) {
  if (pagination.totalPages <= 1) return null;
  return (
    <div className="flex items-center justify-between px-2 pt-4 border-t border-indigo-500/10">
      <span className="text-xs text-slate-500">
        {((page - 1) * 20) + 1}–{Math.min(page * 20, pagination.total)} of {pagination.total.toLocaleString('en-IN')} records
      </span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page <= 1}
          className="px-3 py-1.5 text-xs rounded-lg border border-indigo-500/20 text-slate-400 hover:text-slate-200 hover:bg-indigo-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >← Prev</button>
        <span className="text-xs text-slate-400 font-mono">{page} / {pagination.totalPages}</span>
        <button
          onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))}
          disabled={page >= pagination.totalPages}
          className="px-3 py-1.5 text-xs rounded-lg border border-indigo-500/20 text-slate-400 hover:text-slate-200 hover:bg-indigo-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >Next →</button>
      </div>
    </div>
  );
}

export function LoadingSkeleton({ rows = 8, cols = 6 }) {
  return (
    <div className="animate-pulse space-y-2 p-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-3">
          {Array.from({ length: cols }).map((_, j) => (
            <div key={j} className="h-8 bg-slate-800/60 rounded flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ message = 'No records found' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-3">
        <svg className="w-7 h-7 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        </svg>
      </div>
      <p className="text-sm text-slate-400">{message}</p>
      <p className="text-xs text-slate-600 mt-1">Try adjusting your filters or search term</p>
    </div>
  );
}

export function ErrorState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center mb-3">
        <svg className="w-7 h-7 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <p className="text-sm text-red-400">Failed to load data</p>
      <p className="text-xs text-slate-600 mt-1">{message}</p>
    </div>
  );
}

export function PaymentBadge({ status }) {
  if (!status) return <span className="text-slate-600">—</span>;
  const lower = status.toLowerCase();
  const map = {
    paid:            'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    'cash received': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    unpaid:          'bg-red-500/15 text-red-400 border-red-500/25',
    pending:         'bg-amber-500/15 text-amber-400 border-amber-500/25',
    partial:         'bg-blue-500/15 text-blue-400 border-blue-500/25',
  };
  const cls = Object.entries(map).find(([k]) => lower.includes(k))?.[1] ||
    'bg-slate-500/15 text-slate-400 border-slate-500/25';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${cls}`}>
      {status}
    </span>
  );
}

export function PageHeader({ icon: Icon, breadcrumb, title, subtitle }) {
  return (
    <div className="mb-7">
      <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-slate-400">Modules</span>
        <span>/</span>
        <a href="/sales" className="text-slate-400 hover:text-indigo-400 transition-colors">Sales Analytics</a>
        <span>/</span>
        <span>{breadcrumb}</span>
      </div>
      <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">{title}</h2>
      <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
    </div>
  );
}
