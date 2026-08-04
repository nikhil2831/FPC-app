'use client';

import { useState } from 'react';
import { 
  FileText, 
  Download, 
  Calendar, 
  Filter, 
  FileSpreadsheet, 
  TrendingUp, 
  Users, 
  Package, 
  CreditCard,
  Loader2
} from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function ReportsClient() {
  const [activeReport, setActiveReport] = useState('sales');
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadReady, setDownloadReady] = useState(false);
  const [exportFormat, setExportFormat] = useState('CSV');

  const reportTypes = [
    { id: 'sales', label: 'Sales Report', icon: TrendingUp, desc: 'Detailed breakdown of all input sales and transactions.' },
    { id: 'recovery', label: 'Recovery Report', icon: CreditCard, desc: 'Outstanding balances, collections, and aging analysis.' },
    { id: 'inventory', label: 'Inventory Status', icon: Package, desc: 'Current stock levels, low stock alerts, and valuation.' },
    { id: 'farmers', label: 'Farmer Directory', icon: Users, desc: 'Complete list of onboarded farmers and their profiles.' },
  ];

  const [generatedData, setGeneratedData] = useState(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setDownloadReady(false);
    
    // Call real server action to fetch data
    try {
      // Dynamically import the action so it works correctly on the client side without throwing errors during build if we don't have it imported at top
      const { generateReportAction } = await import('@/app/actions/reports');
      const result = await generateReportAction(activeReport);
      
      if (result.success) {
        setGeneratedData(result);
        setDownloadReady(true);
      } else {
        alert(result.error || 'Failed to generate report');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred while generating the report. Please ensure your database is running.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!generatedData) return;
    
    if (exportFormat === 'CSV') {
      const blob = new Blob([generatedData.csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `${generatedData.fileName}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else if (exportFormat === 'Excel') {
      if (generatedData.rows && generatedData.rows.length > 0) {
        const worksheet = XLSX.utils.json_to_sheet(generatedData.rows);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
        XLSX.writeFile(workbook, `${generatedData.fileName}.xlsx`);
      }
    } else if (exportFormat === 'PDF') {
      if (generatedData.rows && generatedData.rows.length > 0) {
        const doc = new jsPDF('landscape');
        const headers = Object.keys(generatedData.rows[0]);
        const data = generatedData.rows.map(row => headers.map(h => row[h]));
        
        doc.text(`Report: ${reportTypes.find(r => r.id === activeReport)?.label}`, 14, 15);
        
        autoTable(doc, {
          head: [headers],
          body: data,
          startY: 20,
          theme: 'grid',
          styles: { fontSize: 8 },
          headStyles: { fillColor: [99, 102, 241] }
        });
        
        doc.save(`${generatedData.fileName}.pdf`);
      }
    }
    
    setDownloadReady(false);
    setGeneratedData(null);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">Reports Hub</h1>
        <p className="text-sm text-slate-400">Generate, view, and export comprehensive business reports.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Report Selection Sidebar */}
        <div className="lg:col-span-1 space-y-3">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            const isActive = activeReport === report.id;
            
            return (
              <button
                key={report.id}
                onClick={() => {
                  setActiveReport(report.id);
                  setDownloadReady(false);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                  isActive 
                    ? 'bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.1)]' 
                    : 'bg-[rgba(10,14,30,0.5)] border-indigo-500/10 hover:border-indigo-500/20 hover:bg-slate-800/50'
                } backdrop-blur-xl group`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-lg ${isActive ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-400 group-hover:text-slate-300'} transition-colors`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-semibold text-sm mb-1 ${isActive ? 'text-indigo-300' : 'text-slate-200'}`}>
                      {report.label}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {report.desc}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Configuration Area */}
        <div className="lg:col-span-2">
          <div className="bg-[rgba(10,14,30,0.5)] border border-indigo-500/10 rounded-xl p-6 backdrop-blur-xl animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-indigo-500/10">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <Filter className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Report Configuration</h2>
                <p className="text-xs text-slate-400">Customize parameters for your {reportTypes.find(r => r.id === activeReport)?.label.toLowerCase()}</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Date Range Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    Start Date
                  </label>
                  <input 
                    type="date" 
                    className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all [color-scheme:dark]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    End Date
                  </label>
                  <input 
                    type="date" 
                    className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all [color-scheme:dark]"
                  />
                </div>
              </div>

              {/* Format Configuration */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-300">Export Format</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {['CSV', 'Excel', 'PDF'].map((fmt) => (
                    <label key={fmt} className="relative cursor-pointer">
                      <input 
                        type="radio" 
                        name="format" 
                        value={fmt} 
                        checked={exportFormat === fmt} 
                        onChange={(e) => {
                          setExportFormat(e.target.value);
                          setDownloadReady(false);
                          setGeneratedData(null);
                        }} 
                        className="peer sr-only" 
                      />
                      <div className="w-full p-3 rounded-lg border border-indigo-500/10 bg-slate-800/30 text-center text-sm text-slate-400 font-medium peer-checked:bg-indigo-500/10 peer-checked:border-indigo-500/30 peer-checked:text-indigo-300 transition-all hover:bg-slate-800/60">
                        {fmt}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              
              {/* Conditional Filters based on Report Type */}
              {activeReport === 'sales' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Product Category</label>
                  <select className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all appearance-none">
                    <option>All Categories</option>
                    <option>Fertilizers</option>
                    <option>Seeds</option>
                    <option>Pesticides</option>
                  </select>
                </div>
              )}
              
              {activeReport === 'recovery' && (
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Status Filter</label>
                  <select className="w-full bg-slate-900/50 border border-indigo-500/20 rounded-lg px-4 py-2.5 text-slate-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all appearance-none">
                    <option>All Statuses</option>
                    <option>Pending</option>
                    <option>Overdue</option>
                    <option>Paid</option>
                  </select>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-6 border-t border-indigo-500/10 mt-8 space-y-4">
                {generatedData && downloadReady && (
                  <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-3 rounded-lg border border-emerald-400/20 text-sm">
                    <FileText className="w-4 h-4" />
                    Report ready! {generatedData.rowCount} records found. File: {generatedData.fileName}
                  </div>
                )}
                <div className="flex items-center justify-end gap-4">
                {!downloadReady ? (
                  <button 
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-indigo-500/25 disabled:opacity-70"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <FileText className="w-4 h-4" />
                        Generate Report
                      </>
                    )}
                  </button>
                ) : (
                  <button 
                    onClick={handleDownload}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-emerald-500/25 animate-in zoom-in duration-200"
                  >
                    <Download className="w-4 h-4" />
                    Download Now
                  </button>
                )}
                </div>
              </div>
              
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
