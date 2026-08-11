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
      conditions.push('(farmer_name LIKE ? OR produce_name LIKE ? OR village LIKE ?)');
      const like = `%${search.trim()}%`;
      params.push(like, like, like);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const now = Date.now();
    if (!cachedFyList || !cachedProductList || now - cacheTime > 60000) {
      const [[fyRows], [productRows]] = await Promise.all([
        db.execute(`SELECT DISTINCT financial_year FROM output_purchases WHERE financial_year IS NOT NULL AND financial_year != '' ORDER BY financial_year DESC`),
        db.execute(`SELECT DISTINCT produce_name FROM output_purchases WHERE produce_name IS NOT NULL AND produce_name != '' ORDER BY produce_name ASC`)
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
        `SELECT id, sl_no, financial_year, date, mandi_challan_no, produce_name, farmer_name,
                is_shareholder, gender, contact_no, village, block, fpc_staff_name, designation,
                grade, no_of_bags, weight_qtl, rate_qtl, gross_material_amount,
                transport_cost_rate, transport_cost_amount, gross_invoice_amount, quality_deduction,
                farmer_invoice_amount, mandi_tax_percent, mandi_tax_amount, kkc_tax_percent,
                kkc_amount, total_mandi_tax, bank_account_holder, relation,
                mode_of_payment, payment_status, payment_date, voucher_no
         FROM output_purchases
         ${where}
         ORDER BY date DESC, id DESC
         LIMIT ${limit} OFFSET ${offset}`,
        params,
      ),
      db.execute(
        `SELECT
           COUNT(*)                                  AS total_count,
           COALESCE(SUM(no_of_bags), 0)              AS total_bags,
           COALESCE(SUM(weight_qtl), 0)              AS total_weight,
           COALESCE(SUM(gross_invoice_amount), 0)    AS total_gross_invoice,
           COALESCE(SUM(farmer_invoice_amount), 0)   AS total_farmer_invoice,
           COALESCE(SUM(total_mandi_tax), 0)         AS total_mandi_tax
         FROM output_purchases ${where}`,
        params,
      )
    ]);

    const totalRecords = Number(totals.total_count) || 0;

    return NextResponse.json({
      data: JSON.parse(JSON.stringify(rows)),
      summary: {
        totalBags:         Number(totals.total_bags)          || 0,
        totalWeight:       Number(totals.total_weight)        || 0,
        totalGrossInvoice: Number(totals.total_gross_invoice) || 0,
        totalFarmerInvoice:Number(totals.total_farmer_invoice)|| 0,
        totalMandiTax:     Number(totals.total_mandi_tax)     || 0,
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
    console.error('[API] output-purchases error:', err);
    return NextResponse.json({ error: 'Failed to fetch data', detail: err.message }, { status: 500 });
  }
}
