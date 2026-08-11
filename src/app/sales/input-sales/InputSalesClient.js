'use client';

import { useRef } from 'react';
import { Users } from 'lucide-react';
import {
  useSalesData, formatDate, formatINR, formatFY,
  FilterBar, SummaryCards, Pagination, LoadingSkeleton, EmptyState, ErrorState, PaymentBadge, PageHeader, TableScrollHeader
} from '../sales-utils';

export default function InputSalesClient() {
  const {
    data, summary, pagination, fyList, productList,
    loading, error,
    fy, setFy, product, setProduct, search, setSearch,
    page, setPage,
  } = useSalesData('/api/sales/input-sales');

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
    { label: 'Transactions',    value: (summary.totalTransactions || 0).toLocaleString('en-IN'), color: 'text-indigo-400' },
    { label: 'Total Invoice',   value: formatINR(summary.totalInvoice),  color: 'text-blue-400' },
    { label: 'Amount Received',  value: formatINR(summary.totalReceived), color: 'text-emerald-400' },
    { label: 'Total Dues',      value: formatINR(summary.totalDues),     color: 'text-red-400' },
  ];

  const columns = [
    '#', 'Date', 'FY', 'Txn Type', 'Farmer Name', 'Gender', 'Village', 'Block',
    'Contact No', 'Shareholder', 'UID Number', 'Product Cat', 'Product Name',
    'Packets', 'Rate/Unit', 'Invoice Amt', 'Payment Status', 'Received Amt',
    'Dues Amt', 'GST Filling', 'Due Deadline Date', 'Payment Receive Date'
  ];

  return (
    <div className="animate-fade-in-up">
      <PageHeader
        icon={Users}
        breadcrumb="Input Sales"
        title="Input Sales"
        subtitle="Complete sales records of agri-inputs (seeds, fertilisers, pesticides) sold to farmers."
      />

      <SummaryCards cards={summaryCards} />

      <div className="bg-slate-900/60 border border-indigo-500/15 rounded-2xl backdrop-blur-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-indigo-500/10">
          <TableScrollHeader
            title="Sales Records"
            count={loading ? 'Loading…' : `${pagination.total.toLocaleString('en-IN')} records found`}
            totalColumns={22}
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
          <EmptyState message="No sales records found" />
        ) : (
          <>
            <div ref={tableContainerRef} className="custom-table-container max-h-[620px] overflow-auto border-t border-indigo-500/10">
              <table className="w-full min-w-[2100px] border-collapse">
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
                      <td className="px-3.5 py-3 text-[12px] text-slate-100 font-medium whitespace-nowrap">{row.farmer_name || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${row.gender === 'Female' ? 'bg-pink-500/15 text-pink-300 border border-pink-500/25' : 'bg-blue-500/15 text-blue-300 border border-blue-500/25'}`}>
                          {row.gender || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 whitespace-nowrap">{row.village || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{row.block || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 font-mono whitespace-nowrap">{row.contact_no || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${row.is_shareholder === 'Yes' ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/25' : 'bg-slate-500/15 text-slate-400'}`}>
                          {row.is_shareholder || 'No'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[11px] text-slate-500 font-mono whitespace-nowrap">{row.uid || '—'}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-purple-500/15 text-purple-300 border border-purple-500/25">
                          {row.product_cat || '—'}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-100 font-semibold whitespace-nowrap">{row.product_name || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">{Number(row.no_of_packets || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-300 font-mono text-right whitespace-nowrap">₹{Number(row.rate_per_unit || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-200 font-mono text-right whitespace-nowrap">₹{Number(row.invoice_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 whitespace-nowrap"><PaymentBadge status={row.payment_status} /></td>
                      <td className="px-3.5 py-3 text-[12px] text-emerald-400 font-mono font-semibold text-right whitespace-nowrap">₹{Number(row.received_amount || 0).toLocaleString('en-IN')}</td>
                      <td className="px-3.5 py-3 text-[12px] font-mono text-right whitespace-nowrap">
                        <span className={Number(row.dues_amount) > 0 ? 'text-red-400 font-bold' : 'text-slate-500'}>
                          ₹{Number(row.dues_amount || 0).toLocaleString('en-IN')}
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 text-center whitespace-nowrap">{row.gst_filling || '—'}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{formatDate(row.due_deadline)}</td>
                      <td className="px-3.5 py-3 text-[12px] text-slate-400 whitespace-nowrap">{formatDate(row.payment_receive_date)}</td>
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
