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
    // Build dynamic WHERE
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
      conditions.push('(supplier_name LIKE ? OR product_name LIKE ? OR brand_name LIKE ?)');
      const like = `%${search.trim()}%`;
      params.push(like, like, like);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    // Cache filters to avoid expensive DISTINCT queries on every request
    const now = Date.now();
    if (!cachedFyList || !cachedProductList || now - cacheTime > 60000) {
      const [[fyRows], [productRows]] = await Promise.all([
        db.execute(`SELECT DISTINCT financial_year FROM input_purchases WHERE financial_year IS NOT NULL AND financial_year != '' ORDER BY financial_year DESC`),
        db.execute(`SELECT DISTINCT product_name FROM input_purchases WHERE product_name IS NOT NULL AND product_name != '' ORDER BY product_name ASC`)
      ]);
      cachedFyList = fyRows.map(r => r.financial_year);
      cachedProductList = productRows.map(r => r.product_name);
      cacheTime = now;
    }

    // Run main queries in parallel (merged COUNT and SUM)
    const [
      [rows],
      [[totals]],
    ] = await Promise.all([
      db.execute(
        `SELECT id, sl_no, financial_year, date, transaction_type, supplier_name,
                supplier_address, contact_person, mobile, gst_number, product_type,
                brand_name, product_name, pack_size, packets, rate_per_unit,
                invoice_value_wo_gst, gst_percent, gst_amount, gross_invoice_value,
                net_invoice_value, payment_status, payment_date, payment_amount,
                mode_of_payment, cheque_no, remarks, purchase_price_per_pack
         FROM input_purchases
         ${where}
         ORDER BY date DESC, id DESC
         LIMIT ${limit} OFFSET ${offset}`,
        params,
      ),
      db.execute(
        `SELECT
           COUNT(*)                             AS total_count,
           COALESCE(SUM(packets), 0)            AS total_packets,
           COALESCE(SUM(net_invoice_value), 0)  AS total_net_invoice,
           COALESCE(SUM(gst_amount), 0)         AS total_gst_amount,
           COALESCE(SUM(payment_amount), 0)     AS total_payment_amount,
           COALESCE(SUM(invoice_value_wo_gst), 0) AS total_invoice_wo_gst
         FROM input_purchases ${where}`,
        params,
      )
    ]);

    const totalRecords = Number(totals.total_count) || 0;

    return NextResponse.json({
      data: JSON.parse(JSON.stringify(rows)),
      summary: {
        totalPackets:    Number(totals.total_packets)       || 0,
        totalNetInvoice: Number(totals.total_net_invoice)   || 0,
        totalGstAmount:  Number(totals.total_gst_amount)    || 0,
        totalPayment:    Number(totals.total_payment_amount)|| 0,
        totalWoGst:      Number(totals.total_invoice_wo_gst)|| 0,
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
    console.error('[API] input-purchases error:', err);
    return NextResponse.json({ error: 'Failed to fetch data', detail: err.message }, { status: 500 });
  }
}

