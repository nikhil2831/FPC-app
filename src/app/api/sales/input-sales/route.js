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
      conditions.push('product_name = ?');
      params.push(product);
    }
    if (search.trim()) {
      conditions.push('(farmer_name LIKE ? OR village LIKE ? OR product_name LIKE ?)');
      const like = `%${search.trim()}%`;
      params.push(like, like, like);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const now = Date.now();
    if (!cachedFyList || !cachedProductList || now - cacheTime > 60000) {
      const [[fyRows], [productRows]] = await Promise.all([
        db.execute(`SELECT DISTINCT financial_year FROM input_sales WHERE financial_year IS NOT NULL AND financial_year != '' ORDER BY financial_year DESC`),
        db.execute(`SELECT DISTINCT product_name FROM input_sales WHERE product_name IS NOT NULL AND product_name != '' ORDER BY product_name ASC`)
      ]);
      cachedFyList = fyRows.map(r => r.financial_year);
      cachedProductList = productRows.map(r => r.product_name);
      cacheTime = now;
    }

    const [
      [rows],
      [[totals]],
    ] = await Promise.all([
      db.execute(
        `SELECT id, sl_no, financial_year, date, transaction_type, farmer_name, gender,
                village, block, contact_no, is_shareholder, uid, product_cat, product_name,
                no_of_packets, rate_per_unit, invoice_amount, payment_status,
                received_amount, dues_amount, gst_filling, due_deadline, payment_receive_date
         FROM input_sales
         ${where}
         ORDER BY date DESC, id DESC
         LIMIT ${limit} OFFSET ${offset}`,
        params,
      ),
      db.execute(
        `SELECT
           COUNT(*)                             AS total_transactions,
           COALESCE(SUM(no_of_packets), 0)      AS total_packets,
           COALESCE(SUM(invoice_amount), 0)     AS total_invoice,
           COALESCE(SUM(received_amount), 0)    AS total_received,
           COALESCE(SUM(dues_amount), 0)        AS total_dues
         FROM input_sales ${where}`,
        params,
      )
    ]);

    const totalRecords = Number(totals.total_transactions) || 0;

    return NextResponse.json({
      data: JSON.parse(JSON.stringify(rows)),
      summary: {
        totalTransactions: totalRecords,
        totalPackets:      Number(totals.total_packets)      || 0,
        totalInvoice:      Number(totals.total_invoice)      || 0,
        totalReceived:     Number(totals.total_received)     || 0,
        totalDues:         Number(totals.total_dues)         || 0,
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
    console.error('[API] input-sales error:', err);
    return NextResponse.json({ error: 'Failed to fetch data', detail: err.message }, { status: 500 });
  }
}
