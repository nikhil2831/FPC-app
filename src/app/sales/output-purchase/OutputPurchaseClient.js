'use client';

import { useRef } from 'react';
import { Wheat } from 'lucide-react';
import {
  useSalesData, formatDate, formatINR, formatFY,
  FilterBar, SummaryCards, Pagination, LoadingSkeleton, EmptyState, ErrorState, PaymentBadge, PageHeader, TableScrollHeader
} from '../sales-utils';

export default function OutputPurchaseClient() {
  const {
    data, summary, pagination, fyList, productList,
    loading, error,
    fy, setFy, product, setProduct, search, setSearch,
    page, setPage,
  } = useSalesData('/api/sales/output-purchases');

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
    { label: 'Total Bags',        value: (summary.totalBags || 0).toLocaleString('en-IN'),                        color: 'text-indigo-400' },
    { label: 'Total Weight (Qtl)', value: `${Number(summary.totalWeight || 0).toFixed(2)} Qtl`,                    color: 'text-blue-400' },
    { label: 'Gross Invoice',     value: formatINR(summary.totalGrossInvoice),                                    color: 'text-emerald-400' },
    { label: 'Farmer Invoice',    value: formatINR(summary.totalFarmerInvoice),                                   color: 'text-amber-400' },
  ];

  const columns = [
    '#', 'Date', 'FY', 'Challan #', 'Produce Name', 'Farmer Name', 'Shareholder',
    'Gender', 'Contact No', 'Village', 'Block', 'Staff Name', 'Designation',
    'Grade', 'Bags', 'Weight (Qtl)', 'Rate/Qtl', 'Gross Material Amt',
    'Transport Rate/Qtl', 'Transport Amt', 'Gross Invoice Amt', 'Quality Ded.',
    'Farmer Invoice Amt', 'Mandi Tax %', 'Mandi Tax Amt', 'KKC Tax %',
    'KKC Amt', 'Total Mandi Tax', 'Bank Account Holder', 'Relation',
    'Mode of Payment', 'Payment Status', 'Payment Date', 'Voucher / Cheque #'
  ];

  return (
    <div className="animate-fade-in-up">
      <PageHeader
        icon={Wheat}
        breadcrumb="Output Purchase"
        title="Output Purchase"
        subtitle="Complete procurement records of agricultural produce (wheat, soybean, cotton) from farmers with full tax & deduction details."
      />

      <SummaryCards cards={summaryCards} />

      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-indigo-500/10">
          <TableScrollHeader
            title="Procurement Records"
            count={loading ? 'Loading…' : `${pagination.total.toLocaleString('en-IN')} records found`}
            totalColumns={34}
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
          <EmptyState message="No procurement records found" />
        ) : (
          <>
            <div ref={tableContainerRef} className="custom-table-container max-h-[620px] overflow-auto border-t border-indigo-500/10">
              <table className="w-full min-w-[3100px] border-collapse">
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
                      <td className="px-3.5 py-3 text-[11px] text-slate-500 font-mono whitespace-nowrap">{row.mandi_challan_no || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/25">
                          {row.produce_name || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-100 font-medium whitespace-nowrap">{row.farmer_name || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${row.is_shareholder === 'Yes' ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/25' : 'bg-slate-500/15 text-slate-400'}`}>
                          {row.is_shareholder || 'No'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${row.gender === 'Female' ? 'bg-pink-500/15 text-pink-300 border border-pink-500/25' : 'bg-blue-500/15 text-blue-300 border border-blue-500/25'}`}>
                          {row.gender || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono whitespace-nowrap">{row.contact_no || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{row.village || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.block || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{row.fpc_staff_name || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.designation || '—'}</td>
                      <td className="px-3.5 py-3 text-center whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
                          {row.grade || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">{Number(row.no_of_bags || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">{Number(row.weight_qtl || 0).toFixed(2)}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 font-mono text-right whitespace-nowrap">₹{Number(row.rate_qtl || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">₹{Number(row.gross_material_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono text-right whitespace-nowrap">₹{Number(row.transport_cost_rate || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono text-right whitespace-nowrap">₹{Number(row.transport_cost_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">₹{Number(row.gross_invoice_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-red-400 font-mono text-right whitespace-nowrap">{row.quality_deduction ? `₹${Number(row.quality_deduction).toLocaleString('en-IN')}` : '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-emerald-400 font-mono font-bold text-right whitespace-nowrap">₹{Number(row.farmer_invoice_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 text-center whitespace-nowrap">{row.mandi_tax_percent ? `${row.mandi_tax_percent}%` : '0%'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-amber-400 font-mono text-right whitespace-nowrap">₹{Number(row.mandi_tax_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 text-center whitespace-nowrap">{row.kkc_tax_percent ? `${row.kkc_tax_percent}%` : '0%'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-amber-400 font-mono text-right whitespace-nowrap">₹{Number(row.kkc_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-amber-400 font-mono font-semibold text-right whitespace-nowrap">₹{Number(row.total_mandi_tax || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{row.bank_account_holder || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.relation || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.mode_of_payment || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap"><PaymentBadge status={row.payment_status} /></td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{formatDate(row.payment_date)}</td>
                      <td className="px-3.5 py-3 text-[11px] text-slate-500 font-mono whitespace-nowrap">{row.voucher_no || '—'}</td>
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
