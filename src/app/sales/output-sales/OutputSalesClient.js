'use client';

import { useRef } from 'react';
import { TrendingUp } from 'lucide-react';
import {
  useSalesData, formatDate, formatINR, formatFY,
  FilterBar, SummaryCards, Pagination, LoadingSkeleton, EmptyState, ErrorState, PaymentBadge, PageHeader, TableScrollHeader
} from '../sales-utils';

export default function OutputSalesClient() {
  const {
    data, summary, pagination, fyList, productList,
    loading, error,
    fy, setFy, product, setProduct, search, setSearch,
    page, setPage,
  } = useSalesData('/api/sales/output-sales');

  const tableContainerRef = useRef(null);

  const scrollLeft = () => {
    if (tableContainerRef.current) {
      tableContainerRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (tableContainerRef.current) {
      tableContainerRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  const summaryCards = [
    { label: 'Total Bags',       value: (summary.totalBags || 0).toLocaleString('en-IN'),                   color: 'text-indigo-400' },
    { label: 'Invoice Weight',   value: `${Number(summary.totalInvoiceWeight || 0).toFixed(2)} Qtl`,        color: 'text-blue-400' },
    { label: 'Invoice Amount',   value: formatINR(summary.totalInvoiceAmount),                              color: 'text-amber-400' },
    { label: 'Net Received',     value: formatINR(summary.totalNetReceived),                                color: 'text-emerald-400' },
  ];

  const columns = [
    '#', 'Date', 'FY', 'Produce Name', 'Buyer Name', 'GST Number', 'Address',
    'Contact Person', 'Contact Number', 'Grade', 'Bags', 'Inv Weight (Qtl)',
    'Inv Rate', 'Invoice Amt', 'Net Weight (Slip)', 'Inv Value (w/o GST)',
    'GST %', 'GST Amt', 'Inv Amt (with GST)', 'E-Way Bill #', 'TDS Deduction',
    'Misc Deduction', 'GST Hold Amt', 'Net Received Amt', 'Payment Mode',
    'Payment Status', 'Payment Date', 'UTR Number', 'Bhada / Hamali Expense', 'Remarks'
  ];

  return (
    <div className="animate-fade-in-up">
      <PageHeader
        icon={TrendingUp}
        breadcrumb="Output Sales"
        title="Output Sales"
        subtitle="Complete sale records of procured produce to buyers, mandi traders, and processors."
      />

      <SummaryCards cards={summaryCards} />

      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-indigo-500/10">
          <TableScrollHeader
            title="Sales Records"
            count={loading ? 'Loading…' : `${pagination.total.toLocaleString('en-IN')} records found`}
            totalColumns={30}
            onScrollLeft={scrollLeft}
            onScrollRight={scrollRight}
          />
          <FilterBar
            fyList={fyList} productList={productList}
            fy={fy} setFy={setFy}
            product={product} setProduct={setProduct}
            search={search} setSearch={setSearch}
            productLabel="Produce"
          />
        </div>

        {error ? (
          <ErrorState message={error} />
        ) : loading ? (
          <LoadingSkeleton rows={8} cols={10} />
        ) : data.length === 0 ? (
          <EmptyState message="No output sales records found" />
        ) : (
          <>
            <div ref={tableContainerRef} className="custom-table-container max-h-[620px] overflow-auto border-t border-indigo-500/10">
              <table className="w-full min-w-[2800px] border-collapse">
                <thead className="bg-slate-900 sticky top-0 z-20 shadow-sm">
                  <tr>
                    {columns.map(h => (
                      <th key={h} className="px-3.5 py-3 text-left text-[10px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap border-b border-indigo-500/15 bg-slate-900">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    <tr key={row.id} className={`border-b border-indigo-500/5 hover:bg-indigo-500/[0.04] transition-colors ${i % 2 === 0 ? '' : 'bg-slate-900/20'}`}>
                      <td className="px-3.5 py-3 text-[11px] text-slate-500 font-mono whitespace-nowrap">{row.sl_no || i + 1 + (page - 1) * 20}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{formatDate(row.date)}</td>
                      <td className="px-3.5 py-3 text-[11px] text-indigo-300 font-mono whitespace-nowrap">{formatFY(row.financial_year)}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25">
                          {row.produce_name || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-100 font-medium whitespace-nowrap">{row.buyer_name || '—'}</td>
                      <td className="px-3.5 py-3 text-[11px] text-slate-400 font-mono whitespace-nowrap">{row.gst_number || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.address || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{row.contact_person || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono whitespace-nowrap">{row.contact_number || '—'}</td>
                      <td className="px-3.5 py-3 text-center whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                          {row.grade || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">{Number(row.no_of_bags || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">{Number(row.invoice_weight || 0).toFixed(2)}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 font-mono text-right whitespace-nowrap">₹{Number(row.invoice_rate || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">₹{Number(row.invoice_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono text-right whitespace-nowrap">{row.net_weight ? Number(row.net_weight).toFixed(2) : '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 font-mono text-right whitespace-nowrap">₹{Number(row.invoice_value_wo_gst || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 text-center whitespace-nowrap">{row.gst_percent ? `${row.gst_percent}%` : '0%'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-amber-400 font-mono text-right whitespace-nowrap">₹{Number(row.gst_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">₹{Number(row.invoice_amount_with_gst || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[11px] text-slate-500 font-mono whitespace-nowrap">{row.eway_bill_no || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-red-400 font-mono text-right whitespace-nowrap">{row.tds_deduction ? `₹${Number(row.tds_deduction).toLocaleString('en-IN')}` : '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-red-400 font-mono text-right whitespace-nowrap">{row.misc_deduction ? `₹${Number(row.misc_deduction).toLocaleString('en-IN')}` : '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-amber-400 font-mono text-right whitespace-nowrap">{row.gst_hold_amount ? `₹${Number(row.gst_hold_amount).toLocaleString('en-IN')}` : '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-emerald-400 font-mono font-bold text-right whitespace-nowrap">₹{Number(row.net_received_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.payment_mode || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap"><PaymentBadge status={row.payment_status} /></td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{formatDate(row.payment_received_date)}</td>
                      <td className="px-3.5 py-3 text-[11px] text-slate-500 font-mono whitespace-nowrap">{row.utr_number || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono text-right whitespace-nowrap">{row.expense_bhada ? `₹${Number(row.expense_bhada).toLocaleString('en-IN')}` : '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.remarks || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4">
              <Pagination pagination={pagination} page={page} setPage={setPage} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
