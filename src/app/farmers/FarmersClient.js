'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  Users, Search, MapPin, X, ChevronLeft, ChevronRight, UserPlus, CheckCircle2, Loader2
} from 'lucide-react';
import { addFarmerAction } from '@/app/actions/data';

export default function FarmersClient({ initialData, searchParams }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const { farmers = [], totalCount = 0, totalShares = 0, totalCapital = 0, uniqueVillages = [] } = initialData;
  const { search = '', village = 'all', page = 1, limit = 20 } = searchParams;

  const [localSearch, setLocalSearch] = useState(search);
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

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  const updateRoute = (newParams) => {
    const current = new URLSearchParams();
    if (newParams.search) current.set('search', newParams.search);
    if (newParams.village && newParams.village !== 'all') current.set('village', newParams.village);
    if (newParams.page > 1) current.set('page', newParams.page.toString());

    startTransition(() => {
      router.push(`${pathname}?${current.toString()}`);
    });
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setLocalSearch(val);
  };

  const handleSearchSubmit = (e) => {
    if (e.key === 'Enter') {
      updateRoute({ search: localSearch, village, page: 1 });
    }
  };

  const clearSearch = () => {
    setLocalSearch('');
    updateRoute({ search: '', village, page: 1 });
  };

  const totalPages = Math.ceil(totalCount / limit) || 1;

  const handleAddFarmer = async (e) => {
    e.preventDefault();
    setIsAdding(true);
    setAddError('');

    const formData = new FormData(e.target);
    const result = await addFarmerAction(formData);

    if (result.success) {
      setAddSuccess(true);
      setTimeout(() => {
        setAddSuccess(false);
        setShowAddModal(false);
        router.refresh();
      }, 1500);
    } else {
      setAddError(result.error || 'Failed to add farmer');
    }
    setIsAdding(false);
  };

  const inputClass = "w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600";
  const labelClass = "text-sm font-medium text-slate-400 mb-1 block";

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <Users className="w-3.5 h-3.5" />
            <span className="text-slate-400">Modules</span>
            <span>/</span>
            <span>Farmer 360°</span>
          </div>
          <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Shareholders 360°</h2>
          <p className="text-sm text-slate-400 mt-1">Complete view of all registered shareholder farmers.</p>
        </div>
        <button
          onClick={() => { setShowAddModal(true); setAddError(''); setAddSuccess(false); }}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/25 shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          Add Farmer
        </button>
      </div>

      {/* Summary Cards */}
      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 stagger-children ${isPending ? 'opacity-50' : ''}`}>
        {[
          { label: 'Total Shareholders', value: totalCount, color: 'text-indigo-400' },
          { label: 'Total Shares', value: totalShares, color: 'text-emerald-400' },
          { label: 'Share Capital', value: `₹${totalCapital.toLocaleString('en-IN')}`, color: 'text-blue-400' },
          { label: 'Avg Capital/Farmer', value: `₹${(totalCount ? (totalCapital / totalCount) : 0).toLocaleString('en-IN', {maximumFractionDigits:0})}`, color: 'text-purple-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl p-5 backdrop-blur-xl">
            <div className={`text-2xl font-extrabold tracking-tight ${stat.color}`}>{stat.value}</div>
            <div className="text-[11px] text-slate-500 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex items-center gap-2 bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3.5 py-2 focus-within:border-indigo-500/40 transition-colors flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search and press Enter..."
            value={localSearch}
            onChange={handleSearch}
            onKeyDown={handleSearchSubmit}
            className="bg-transparent border-none outline-none text-slate-200 text-[13px] w-full placeholder:text-slate-600"
          />
          {localSearch && (
            <button onClick={clearSearch} className="text-slate-500 hover:text-slate-300">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <select
          value={village}
          onChange={(e) => updateRoute({ search, village: e.target.value, page: 1 })}
          className="bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3 py-2 text-slate-200 text-[13px] cursor-pointer focus:border-indigo-500/40 outline-none appearance-none pr-8"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
        >
          <option value="all" className="bg-slate-900">All Villages</option>
          {uniqueVillages.map(v => (
            <option key={v} value={v} className="bg-slate-900">{v}</option>
          ))}
        </select>

        <span className="text-xs text-slate-500 ml-auto">{totalCount} farmers found</span>
      </div>

      {/* Farmer Table */}
      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Farmer Details</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Location</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Shares</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Capital</th>
                <th className="px-5 py-3 text-right text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Received</th>
                <th className="px-5 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Father/Husband</th>
              </tr>
            </thead>
            <tbody className={isPending ? 'opacity-50 pointer-events-none' : ''}>
              {farmers.map((farmer) => {
                const initials = (farmer.member_name || 'U').split(' ').map(n => n[0]).join('').slice(0, 2);
                
                return (
                  <tr key={farmer.id} className="border-b border-indigo-500/5 hover:bg-indigo-500/[0.03]">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-400 flex items-center justify-center font-bold text-[11px] text-white shrink-0 uppercase">
                          {initials}
                        </div>
                        <div>
                          <div className="text-[13px] font-medium text-slate-300">{farmer.member_name}</div>
                          <div className="text-[11px] text-slate-500">{farmer.mobile || 'No Mobile'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1 text-[13px] text-slate-300">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {farmer.village || 'Unknown'}
                      </div>
                      <div className="text-[11px] text-slate-500 ml-4">{farmer.block}, {farmer.district}</div>
                    </td>
                    <td className="px-5 py-3 text-right text-[13px] font-mono font-semibold text-slate-200">
                      {farmer.no_of_shares || 0}
                    </td>
                    <td className="px-5 py-3 text-right text-[13px] text-slate-300 font-mono">
                      ₹{Number(farmer.share_capital_value || 0).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3 text-right text-[13px] text-slate-300 font-mono">
                      ₹{Number(farmer.total_received || 0).toLocaleString('en-IN')}
                    </td>
                    <td className="px-5 py-3 text-[12px] text-slate-400">
                      {farmer.father_husband_name || 'N/A'}
                    </td>
                  </tr>
                );
              })}
              {farmers.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-8 text-center text-slate-500 text-sm">
                    No farmers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination UI */}
        {totalPages > 1 && (
          <div className="px-5 py-4 border-t border-indigo-500/10 flex items-center justify-between bg-slate-900/30">
            <span className="text-xs text-slate-500">
              Showing <span className="font-medium text-slate-300">{((page - 1) * limit) + 1}</span> to <span className="font-medium text-slate-300">{Math.min(page * limit, totalCount)}</span> of <span className="font-medium text-slate-300">{totalCount}</span> results
            </span>
            <div className="flex items-center gap-1">
              <button 
                onClick={() => updateRoute({ search, village, page: page - 1 })}
                disabled={page <= 1 || isPending}
                className="p-1.5 rounded-lg border border-indigo-500/15 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              <span className="text-[13px] font-medium text-slate-300 px-3">
                Page {page} of {totalPages}
              </span>

              <button 
                onClick={() => updateRoute({ search, village, page: page + 1 })}
                disabled={page >= totalPages || isPending}
                className="p-1.5 rounded-lg border border-indigo-500/15 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ======= ADD FARMER MODAL ======= */}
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
                  <UserPlus className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Add New Farmer</h3>
                  <p className="text-xs text-slate-400">Register a new shareholder farmer</p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Success Message */}
            {addSuccess && (
              <div className="mx-6 mt-4 flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-3 rounded-lg border border-emerald-400/20 text-sm">
                <CheckCircle2 className="w-4 h-4" />
                Farmer added successfully!
              </div>
            )}

            {/* Error Message */}
            {addError && (
              <div className="mx-6 mt-4 text-red-400 bg-red-400/10 px-4 py-3 rounded-lg border border-red-400/20 text-sm">
                {addError}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleAddFarmer} className="p-6 space-y-6">
              {/* Personal Info */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Personal Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input type="text" name="member_name" required className={inputClass} placeholder="e.g. Ramesh Kumar" />
                  </div>
                  <div>
                    <label className={labelClass}>Father / Husband Name</label>
                    <input type="text" name="father_husband_name" className={inputClass} placeholder="e.g. Suresh Kumar" />
                  </div>
                  <div>
                    <label className={labelClass}>Mobile Number</label>
                    <input type="text" name="mobile" className={inputClass} placeholder="e.g. 9876543210" />
                  </div>
                  <div>
                    <label className={labelClass}>Aadhaar Number</label>
                    <input type="text" name="aadhaar_no" className={inputClass} placeholder="e.g. 1234 5678 9012" />
                  </div>
                  <div>
                    <label className={labelClass}>Date of Birth</label>
                    <input type="date" name="dob" className={`${inputClass} [color-scheme:dark]`} />
                  </div>
                  <div>
                    <label className={labelClass}>Registration Date</label>
                    <input type="date" name="date" defaultValue={new Date().toISOString().split('T')[0]} className={`${inputClass} [color-scheme:dark]`} />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Address Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Village</label>
                    <input type="text" name="village" className={inputClass} placeholder="e.g. Lalganj" />
                  </div>
                  <div>
                    <label className={labelClass}>Post Office</label>
                    <input type="text" name="post_office" className={inputClass} placeholder="e.g. Lalganj PO" />
                  </div>
                  <div>
                    <label className={labelClass}>Block</label>
                    <input type="text" name="block" className={inputClass} placeholder="e.g. Sadar" />
                  </div>
                  <div>
                    <label className={labelClass}>District</label>
                    <input type="text" name="district" className={inputClass} placeholder="e.g. Varanasi" />
                  </div>
                </div>
              </div>

              {/* Share Details */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Shareholding Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Number of Shares</label>
                    <input type="number" name="no_of_shares" min="0" defaultValue="0" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Share Capital Value (₹)</label>
                    <input type="number" name="share_capital_value" min="0" step="0.01" defaultValue="0" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Face Value (₹)</label>
                    <input type="number" name="face_value" min="0" step="0.01" defaultValue="0" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Total Received (₹)</label>
                    <input type="number" name="total_received" min="0" step="0.01" defaultValue="0" className={inputClass} />
                  </div>
                </div>
              </div>

              {/* Nominee Details */}
              <div>
                <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-4">Nominee Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Nominee Name</label>
                    <input type="text" name="nominee_name" className={inputClass} placeholder="e.g. Wife Name" />
                  </div>
                  <div>
                    <label className={labelClass}>Nominee Relation</label>
                    <input type="text" name="nominee_relation" className={inputClass} placeholder="e.g. Wife / Son" />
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
                    <><UserPlus className="w-4 h-4" /> Add Farmer</>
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
