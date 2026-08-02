'use client';

import { useState, useMemo } from 'react';
import {
  Users, Search, MapPin, Droplets, Leaf, Phone, CreditCard,
  ChevronDown, ChevronUp, X, ShoppingCart,
} from 'lucide-react';
import {
  farmers, villages, crops, recoveryData, getVillageName, formatCurrency,
} from '@/lib/demoData';

export default function FarmersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [villageFilter, setVillageFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedFarmer, setExpandedFarmer] = useState(null);

  const filteredFarmers = useMemo(() => {
    return farmers.filter((f) => {
      const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.phone.includes(searchQuery);
      const matchesVillage = villageFilter === 'all' || f.village_id === parseInt(villageFilter);
      const matchesStatus = statusFilter === 'all' || f.status === statusFilter;
      return matchesSearch && matchesVillage && matchesStatus;
    });
  }, [searchQuery, villageFilter, statusFilter]);

  const getFarmerCrops = (farmerId) => crops.filter(c => c.farmer_id === farmerId);
  const getFarmerRecovery = (farmerId) => recoveryData.filter(r => r.farmer_id === farmerId);

  const totalLand = farmers.reduce((sum, f) => sum + f.total_land_acres, 0);
  const activeFarmers = farmers.filter(f => f.status === 'Active').length;

  return (
    <div className="animate-fade-in-up">
      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
          <Users className="w-3.5 h-3.5" />
          <span className="text-slate-400">Modules</span>
          <span>/</span>
          <span>Farmer 360°</span>
        </div>
        <h2 className="text-[26px] font-extrabold text-slate-100 tracking-tight">Farmer 360°</h2>
        <p className="text-sm text-slate-400 mt-1">Complete view of all registered farmers with crops, purchases, and recovery details.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 stagger-children">
        {[
          { label: 'Total Farmers', value: farmers.length, color: 'text-indigo-400' },
          { label: 'Active', value: activeFarmers, color: 'text-emerald-400' },
          { label: 'Total Land', value: `${totalLand.toFixed(0)} Acres`, color: 'text-blue-400' },
          { label: 'Avg Land', value: `${(totalLand / farmers.length).toFixed(1)} Acres`, color: 'text-purple-400' },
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
            placeholder="Search farmers by name or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-slate-200 text-[13px] w-full placeholder:text-slate-600"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-slate-300">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <select
          value={villageFilter}
          onChange={(e) => setVillageFilter(e.target.value)}
          className="bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3 py-2 text-slate-200 text-[13px] cursor-pointer focus:border-indigo-500/40 outline-none appearance-none pr-8"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
        >
          <option value="all" className="bg-slate-900">All Villages</option>
          {villages.map(v => (
            <option key={v.id} value={v.id} className="bg-slate-900">{v.name}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-900/50 border border-indigo-500/15 rounded-lg px-3 py-2 text-slate-200 text-[13px] cursor-pointer focus:border-indigo-500/40 outline-none appearance-none pr-8"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
        >
          <option value="all" className="bg-slate-900">All Status</option>
          <option value="Active" className="bg-slate-900">Active</option>
          <option value="Inactive" className="bg-slate-900">Inactive</option>
          <option value="Dormant" className="bg-slate-900">Dormant</option>
        </select>

        <span className="text-xs text-slate-500 ml-auto">{filteredFarmers.length} farmers found</span>
      </div>

      {/* Farmer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredFarmers.map((farmer) => {
          const villageName = getVillageName(farmer.village_id);
          const farmerCrops = getFarmerCrops(farmer.id);
          const farmerRecovery = getFarmerRecovery(farmer.id);
          const isExpanded = expandedFarmer === farmer.id;
          const initials = farmer.name.split(' ').map(n => n[0]).join('').slice(0, 2);

          return (
            <div
              key={farmer.id}
              className={`bg-slate-900/60 border rounded-2xl backdrop-blur-xl transition-all duration-250 cursor-pointer
                ${isExpanded ? 'border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.15)]' : 'border-indigo-500/15 hover:border-indigo-500/25 hover:-translate-y-0.5'}`}
              onClick={() => setExpandedFarmer(isExpanded ? null : farmer.id)}
            >
              {/* Card Header */}
              <div className="p-5">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-400 flex items-center justify-center font-bold text-[15px] text-white shrink-0">
                    {initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[15px] font-semibold text-slate-200 truncate">{farmer.name}</div>
                    <div className="flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="w-3 h-3" />
                      {villageName}
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider
                    ${farmer.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      farmer.status === 'Inactive' ? 'bg-red-500/10 text-red-400 border border-red-500/30' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current" />
                    {farmer.status}
                  </span>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center">
                    <div className="text-base font-bold text-slate-200">{farmer.total_land_acres}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">Acres</div>
                  </div>
                  <div className="text-center">
                    <div className="text-base font-bold text-slate-200">{farmer.irrigation}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">Irrigation</div>
                  </div>
                  <div className="text-center">
                    <div className="text-base font-bold text-slate-200">{farmerCrops.length}</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-wider">Crops</div>
                  </div>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="border-t border-indigo-500/10 p-5 space-y-4 animate-fade-in-up">
                  {/* Contact */}
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Phone className="w-4 h-4 text-indigo-400" />
                    {farmer.phone}
                    <span className="text-slate-600 mx-1">|</span>
                    <span className="text-slate-500">Joined: {farmer.join_date}</span>
                  </div>

                  {/* Crops */}
                  {farmerCrops.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <Leaf className="w-3.5 h-3.5 text-emerald-400" />
                        Crops
                      </div>
                      <div className="space-y-2">
                        {farmerCrops.map((crop, i) => (
                          <div key={i} className="flex items-center justify-between bg-slate-800/40 rounded-lg px-3 py-2 text-xs">
                            <span className="font-medium text-slate-300">{crop.crop_name}</span>
                            <span className="text-slate-500">{crop.season} • {crop.area_acres} acres</span>
                            <span className="text-emerald-400">{crop.actual_yield} Qtl</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Recovery */}
                  {farmerRecovery.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <CreditCard className="w-3.5 h-3.5 text-amber-400" />
                        Recovery
                      </div>
                      <div className="space-y-2">
                        {farmerRecovery.map((rec, i) => (
                          <div key={i} className="flex items-center justify-between bg-slate-800/40 rounded-lg px-3 py-2 text-xs">
                            <span className={`font-semibold
                              ${rec.status === 'Paid' ? 'text-emerald-400' :
                                rec.status === 'Overdue' ? 'text-red-400' :
                                rec.status === 'Partial' ? 'text-amber-400' : 'text-blue-400'
                              }`}>
                              {rec.status}
                            </span>
                            <span className="text-slate-500">Due: ₹{rec.total_due.toLocaleString('en-IN')}</span>
                            <span className="text-slate-300 font-mono">Bal: ₹{rec.balance.toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Expand indicator */}
              <div className="flex justify-center py-2 border-t border-indigo-500/5">
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-slate-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-600" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
