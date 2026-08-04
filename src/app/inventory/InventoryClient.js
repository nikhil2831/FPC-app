'use client';

import { useState, useEffect } from 'react';
import { Package, Search, ChevronLeft, ChevronRight, Plus, X, CheckCircle2, Loader2 } from 'lucide-react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { addInventoryItemAction } from '@/app/actions/data';

const chartColors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

export default function InventoryClient({ 
  inventory,
  categories,
  categoryData,
  totalValue,
  totalItems,
  totalRows,
  currentPage,
  limit,
  currentSearch,
  currentCategory 
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(currentSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(currentSearch);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [addSuccess, setAddSuccess] = useState(false);
  const [addError, setAddError] = useState('');

  // Lock body scroll when modal is open
  useEffect(() => {
    if (showAddModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [showAddModal]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    let changed = false;

    if (debouncedSearch !== currentSearch) {
      if (debouncedSearch) {
        params.set('search', debouncedSearch);
      } else {
        params.delete('search');
      }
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

  const handleCategoryChange = (e) => {
    const val = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    if (val !== 'all') {
      params.set('category', val);
    } else {
      params.delete('category');
    }
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  const totalPages = Math.ceil(totalRows / limit) || 1;
  const startIndex = (currentPage - 1) * limit;

  const handleAddItem = async (e) => {
    e.preventDefault();
    setIsAdding(true);
    setAddError('');

    const formData = new FormData(e.target);
    const result = await addInventoryItemAction(formData);

    if (result.success) {
      setAddSuccess(true);
      setTimeout(() => {
        setAddSuccess(false);
        setShowAddModal(false);
        router.refresh();
      }, 1500);
    } else {
      setAddError(result.error || 'Failed to add item');
    }
    setIsAdding(false);
  };

  const inputClass = "w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600";
  const labelClass = "text-sm font-medium text-slate-400 mb-1 block";

  return (
    <div className="animate-fade-in-up">
      <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Package className="w-3.5 h-3.5" />
            <span className="text-slate-400">Modules</span>
            <span>/</span>
            <span>Inventory Intelligence</span>
          </div>
          <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Inventory Intelligence</h2>
          <p className="text-sm text-slate-400 mt-1">Stock levels and inventory classification from Input Purchases.</p>
        </div>
        <button
          onClick={() => { setShowAddModal(true); setAddError(''); setAddSuccess(false); }}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/25 shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Purchase
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7 stagger-children">
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl">
          <div className="text-2xl font-extrabold text-indigo-400">₹{(totalValue / 100000).toFixed(2)}L</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">Total Stock Value</div>
        </div>
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl">
          <div className="text-2xl font-extrabold text-emerald-400">{totalItems}</div>
          <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">Total Distinct Items</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
        <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-6 backdrop-blur-xl">
          <h3 className="text-base font-bold text-slate-100 mb-1">Category-wise Stock Value</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.06)" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ background: '#0f1629', border: '1px solid rgba(99,102,241,0.15)', borderRadius: 8 }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                {categoryData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3.5 py-2">
            <Search className="w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-slate-200 text-[13px] w-48"
            />
          </div>
          <select
            value={currentCategory}
            onChange={handleCategoryChange}
            className="bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3 py-2 text-slate-200 text-[13px] outline-none"
          >
            <option value="all" className="bg-slate-900">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c} className="bg-slate-900">{c}</option>
            ))}
          </select>
        </div>
        <div className="text-[13px] text-slate-400">
          Showing {totalRows === 0 ? 0 : startIndex + 1}-{Math.min(startIndex + limit, totalRows)} of {totalRows} products
        </div>
      </div>

      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider w-12">S.No</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Packets</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Value</th>
              </tr>
            </thead>
            <tbody>
              {inventory.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-5 py-8 text-center text-sm text-slate-500">
                    No products found matching your filters.
                  </td>
                </tr>
              ) : (
                inventory.map((inv, idx) => (
                  <tr key={inv.product_name} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03]">
                    <td className="px-5 py-3 text-[13px] text-slate-400 font-mono">{startIndex + idx + 1}</td>
                    <td className="px-5 py-3">
                      <div className="text-[13px] font-medium text-slate-300">{inv.product_name}</div>
                      <div className="text-[11px] text-slate-500">{inv.brand || '-'} · {inv.pack_size || '-'}</div>
                    </td>
                    <td className="px-5 py-3 text-[13px] text-slate-400">{inv.product_type}</td>
                    <td className="px-5 py-3 text-right text-[13px] font-mono font-semibold text-slate-200">{Number(inv.quantity).toLocaleString('en-IN')}</td>
                    <td className="px-5 py-3 text-right text-[13px] text-slate-300 font-mono">₹{Number(inv.total_value).toLocaleString('en-IN')}</td>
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

      {/* ======= ADD INVENTORY MODAL ======= */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-10 p-4 overflow-y-auto">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          
          {/* Modal */}
          <div className="relative bg-[#0c1029] border border-indigo-500/20 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl shadow-indigo-500/10">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-indigo-500/10 sticky top-0 bg-[#0c1029] z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                  <Package className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Add New Purchase</h3>
                  <p className="text-xs text-slate-400">Record a new input purchase entry</p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            {addSuccess && (
              <div className="mx-6 mt-4 flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-3 rounded-lg border border-emerald-400/20 text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Item added successfully!
              </div>
            )}

            {addError && (
              <div className="mx-6 mt-4 text-red-400 bg-red-400/10 px-4 py-3 rounded-lg border border-red-400/20 text-sm">
                {addError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleAddItem} className="p-6 space-y-6">
              {/* Product Info */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Product Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Product Name *</label>
                    <input type="text" name="product_name" required className={inputClass} placeholder="e.g. DAP Fertilizer" />
                  </div>
                  <div>
                    <label className={labelClass}>Brand Name</label>
                    <input type="text" name="brand_name" className={inputClass} placeholder="e.g. IFFCO" />
                  </div>
                  <div>
                    <label className={labelClass}>Product Type / Category</label>
                    <input type="text" name="product_type" className={inputClass} placeholder="e.g. Fertilizer, Seeds, Pesticide" list="product-types" />
                    <datalist id="product-types">
                      {categories.map(c => <option key={c} value={c} />)}
                    </datalist>
                  </div>
                  <div>
                    <label className={labelClass}>Pack Size</label>
                    <input type="text" name="pack_size" className={inputClass} placeholder="e.g. 50 Kg" />
                  </div>
                </div>
              </div>

              {/* Quantity & Price */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Quantity & Pricing</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Packets / Qty</label>
                    <input type="number" name="packets" min="0" defaultValue="0" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Rate Per Unit (₹)</label>
                    <input type="number" name="rate_per_unit" min="0" step="0.01" defaultValue="0" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>GST %</label>
                    <input type="number" name="gst_percent" min="0" step="0.01" defaultValue="0" className={inputClass} />
                  </div>
                </div>
              </div>

              {/* Supplier Info */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Supplier Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Supplier Name</label>
                    <input type="text" name="supplier_name" className={inputClass} placeholder="e.g. ABC Agro Pvt Ltd" />
                  </div>
                  <div>
                    <label className={labelClass}>Supplier Mobile</label>
                    <input type="text" name="mobile" className={inputClass} placeholder="e.g. 9876543210" />
                  </div>
                  <div>
                    <label className={labelClass}>Supplier Address</label>
                    <input type="text" name="supplier_address" className={inputClass} placeholder="e.g. Market Road, Varanasi" />
                  </div>
                  <div>
                    <label className={labelClass}>GST Number</label>
                    <input type="text" name="gst_number" className={inputClass} placeholder="e.g. 22AAAAA0000A1Z5" />
                  </div>
                </div>
              </div>

              {/* Date & FY */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Date Info</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Purchase Date</label>
                    <input type="date" name="date" defaultValue={new Date().toISOString().split('T')[0]} className={`${inputClass} [color-scheme:dark]`} />
                  </div>
                  <div>
                    <label className={labelClass}>Financial Year</label>
                    <input type="text" name="financial_year" defaultValue="2025-26" className={inputClass} />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-indigo-500/10">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-5 py-2.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800/50 text-sm font-medium transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isAdding || addSuccess}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-70 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-indigo-500/25"
                >
                  {isAdding ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Adding...</>
                  ) : addSuccess ? (
                    <><CheckCircle2 className="w-4 h-4" /> Added!</>
                  ) : (
                    <><Plus className="w-4 h-4" /> Add Purchase</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
