import { NextResponse } from 'next/server';
import db from '@/lib/db';

let cachedFyList = null;
let cachedProductList = null;
let cacheTime = 0;

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const fy      = searchParams.get('fy')      || 'all';
  const product = searchParams.get('product') || 'all';
  const search  = searchParams.get('search')  || '';
  const page    = Math.max(1, parseInt(searchParams.get('page')  || '1', 10));
  const limit   = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '20', 10)));
  const offset  = (page - 1) * limit;

  try {
    const conditions = [];
    const params = [];

    if (fy !== 'all') {
      conditions.push('financial_year = ?');
      params.push(fy);
    }
    if (product !== 'all') {
      conditions.push('produce_name = ?');
      params.push(product);
    }
    if (search.trim()) {
      conditions.push('(buyer_name LIKE ? OR produce_name LIKE ? OR address LIKE ?)');
      const like = `%${search.trim()}%`;
      params.push(like, like, like);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const now = Date.now();
    if (!cachedFyList || !cachedProductList || now - cacheTime > 60000) {
      const [[fyRows], [productRows]] = await Promise.all([
        db.execute(`SELECT DISTINCT financial_year FROM output_sales WHERE financial_year IS NOT NULL AND financial_year != '' ORDER BY financial_year DESC`),
        db.execute(`SELECT DISTINCT produce_name FROM output_sales WHERE produce_name IS NOT NULL AND produce_name != '' ORDER BY produce_name ASC`)
      ]);
      cachedFyList = fyRows.map(r => r.financial_year);
      cachedProductList = productRows.map(r => r.produce_name);
      cacheTime = now;
    }

    const [
      [rows],
      [[totals]],
    ] = await Promise.all([
      db.execute(
        `SELECT id, sl_no, financial_year, date, produce_name, buyer_name, gst_number,
                address, contact_person, contact_number, grade, no_of_bags, invoice_weight,
                invoice_rate, invoice_amount, net_weight, invoice_value_wo_gst, gst_percent,
                gst_amount, invoice_amount_with_gst, eway_bill_no, tds_deduction,
                misc_deduction, gst_hold_amount, net_received_amount, payment_mode,
                payment_status, payment_received_date, utr_number, remarks, expense_bhada
         FROM output_sales
         ${where}
         ORDER BY date DESC, id DESC
         LIMIT ${limit} OFFSET ${offset}`,
        params,
      ),
      db.execute(
        `SELECT
           COUNT(*)                                AS total_count,
           COALESCE(SUM(no_of_bags), 0)           AS total_bags,
           COALESCE(SUM(invoice_weight), 0)        AS total_invoice_weight,
           COALESCE(SUM(invoice_amount), 0)        AS total_invoice_amount,
           COALESCE(SUM(net_received_amount), 0)   AS total_net_received,
           COALESCE(SUM(gst_amount), 0)            AS total_gst,
           COALESCE(SUM(tds_deduction), 0)         AS total_tds
         FROM output_sales ${where}`,
        params,
      )
    ]);

    const totalRecords = Number(totals.total_count) || 0;

    return NextResponse.json({
      data: JSON.parse(JSON.stringify(rows)),
      summary: {
        totalBags:          Number(totals.total_bags)           || 0,
        totalInvoiceWeight: Number(totals.total_invoice_weight) || 0,
        totalInvoiceAmount: Number(totals.total_invoice_amount) || 0,
        totalNetReceived:   Number(totals.total_net_received)   || 0,
        totalGst:           Number(totals.total_gst)            || 0,
        totalTds:           Number(totals.total_tds)            || 0,
      },
      pagination: {
        page,
        limit,
        total:      totalRecords,
        totalPages: Math.ceil(totalRecords / limit),
      },
      filters: {
        fyList:      cachedFyList,
        productList: cachedProductList,
      },
    });
  } catch (err) {
    console.error('[API] output-sales error:', err);
    return NextResponse.json({ error: 'Failed to fetch data', detail: err.message }, { status: 500 });
  }
}
