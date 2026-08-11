'use client';

import { useRef } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  useSalesData, formatDate, formatINR, formatFY,
  FilterBar, SummaryCards, Pagination, LoadingSkeleton, EmptyState, ErrorState, PaymentBadge, PageHeader, TableScrollHeader
} from '../sales-utils';

export default function InputPurchaseClient() {
  const {
    data, summary, pagination, fyList, productList,
    loading, error,
    fy, setFy, product, setProduct, search, setSearch,
    page, setPage,
  } = useSalesData('/api/sales/input-purchases');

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
    { label: 'Total Packets',     value: (summary.totalPackets || 0).toLocaleString('en-IN'),  color: 'text-indigo-400' },
    { label: 'Net Invoice Value', value: formatINR(summary.totalNetInvoice), color: 'text-emerald-400' },
    { label: 'GST Amount',        value: formatINR(summary.totalGstAmount),   color: 'text-amber-400' },
    { label: 'Amount Paid',       value: formatINR(summary.totalPayment),     color: 'text-blue-400' },
  ];

  const columns = [
    '#', 'Date', 'FY', 'Txn Type', 'Supplier Name', 'Supplier Address',
    'Contact Person', 'Mobile', 'GST Number', 'Product Type', 'Brand Name',
    'Product Name', 'Pack Size', 'Packets', 'Rate/Unit', 'Purchase Price/Pack',
    'Invoice Value (w/o GST)', 'GST %', 'GST Amount', 'Gross Invoice Value',
    'Net Invoice Value', 'Payment Status', 'Payment Date', 'Payment Amount',
    'Mode of Payment', 'Cheque / Voucher #', 'Remarks'
  ];

  return (
    <div className="animate-fade-in-up">
      <PageHeader
        icon={ShoppingBag}
        breadcrumb="Input Purchase"
        title="Input Purchase"
        subtitle="Complete agri-input procurement records from suppliers with full transactional & tax breakdown."
      />

      <SummaryCards cards={summaryCards} />

      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-indigo-500/10">
          <TableScrollHeader
            title="Purchase Records"
            count={loading ? 'Loading…' : `${pagination.total.toLocaleString('en-IN')} records found`}
            totalColumns={27}
            onScrollLeft={scrollLeft}
            onScrollRight={scrollRight}
          />
          <FilterBar
            fyList={fyList} productList={productList}
            fy={fy} setFy={setFy}
            product={product} setProduct={setProduct}
            search={search} setSearch={setSearch}
            productLabel="Product"
          />
        </div>

        {error ? (
          <ErrorState message={error} />
        ) : loading ? (
          <LoadingSkeleton rows={8} cols={10} />
        ) : data.length === 0 ? (
          <EmptyState message="No purchase records found" />
        ) : (
          <>
            <div ref={tableContainerRef} className="custom-table-container max-h-[620px] overflow-auto border-t border-indigo-500/10">
              <table className="w-full min-w-[2400px] border-collapse">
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
                      <td className="px-3.5 py-3 text-[11px] text-slate-400 whitespace-nowrap">{row.transaction_type || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-100 font-medium whitespace-nowrap">{row.supplier_name || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.supplier_address || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{row.contact_person || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono whitespace-nowrap">{row.mobile || '—'}</td>
                      <td className="px-3.5 py-3 text-[11px] text-slate-400 font-mono whitespace-nowrap">{row.gst_number || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/25">
                          {row.product_type || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{row.brand_name || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-100 font-semibold whitespace-nowrap">{row.product_name || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.pack_size || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">{Number(row.packets || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 font-mono text-right whitespace-nowrap">₹{Number(row.rate_per_unit || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 font-mono text-right whitespace-nowrap">₹{Number(row.purchase_price_per_pack || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 font-mono text-right whitespace-nowrap">₹{Number(row.invoice_value_wo_gst || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 text-center whitespace-nowrap">{row.gst_percent ? `${row.gst_percent}%` : '0%'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-amber-400 font-mono text-right whitespace-nowrap">₹{Number(row.gst_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">₹{Number(row.gross_invoice_value || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-emerald-400 font-mono font-bold text-right whitespace-nowrap">₹{Number(row.net_invoice_value || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap"><PaymentBadge status={row.payment_status} /></td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{formatDate(row.payment_date)}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">₹{Number(row.payment_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.mode_of_payment || '—'}</td>
                      <td className="px-3.5 py-3 text-[11px] text-slate-500 font-mono whitespace-nowrap">{row.cheque_no || '—'}</td>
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
