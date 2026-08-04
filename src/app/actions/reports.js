'use server';

import db from '@/lib/db';

export async function generateReportAction(reportType, filters = {}) {
  try {
    let sql = '';
    let params = [];

    if (reportType === 'sales') {
      sql = `
        SELECT 
          date, 
          farmer_name, 
          village,
          product_name, 
          product_cat as category, 
          no_of_packets, 
          rate_per_unit, 
          invoice_amount, 
          received_amount, 
          dues_amount,
          payment_status
        FROM input_sales 
        WHERE farmer_name IS NOT NULL AND farmer_name != ''
      `;
    } else if (reportType === 'recovery') {
      sql = `
        SELECT 
          date, 
          farmer_name, 
          village,
          product_name,
          invoice_amount as total_due, 
          received_amount as total_paid, 
          dues_amount as balance_due,
          payment_status as status
        FROM input_sales 
        WHERE dues_amount > 0
      `;
    } else if (reportType === 'inventory') {
      sql = `
        SELECT 
          product_name, 
          brand_name, 
          pack_size, 
          product_type, 
          SUM(CAST(packets AS DECIMAL(10,2))) as quantity, 
          SUM(CAST(net_invoice_value AS DECIMAL(15,2))) as total_value
        FROM input_purchases
        WHERE product_name IS NOT NULL AND product_name != ''
        GROUP BY product_name, brand_name, pack_size, product_type
      `;
    } else if (reportType === 'farmers') {
      sql = `
        SELECT 
          member_name, 
          father_husband_name, 
          village, 
          mobile, 
          no_of_shares, 
          share_capital_value,
          total_received,
          block,
          district
        FROM farmers_shareholders
        WHERE member_name IS NOT NULL AND member_name != ''
      `;
    } else {
      return { success: false, error: 'Invalid report type' };
    }

    const [rows] = await db.query(sql, params);
    
    if (rows.length === 0) {
      return { success: false, error: 'No data found for this report.' };
    }

    // Simple CSV conversion
    const headers = Object.keys(rows[0]);
    let csvString = headers.join(',') + '\n';
    
    rows.forEach(row => {
      const rowValues = headers.map(header => {
        let val = row[header];
        if (val === null || val === undefined) val = '';
        // Escape quotes and commas
        val = String(val).replace(/"/g, '""');
        if (val.includes(',') || val.includes('\n') || val.includes('"')) {
          val = `"${val}"`;
        }
        return val;
      });
      csvString += rowValues.join(',') + '\n';
    });

    return { 
      success: true, 
      csvString,
      rows,
      rowCount: rows.length,
      fileName: `${reportType}_report_${new Date().toISOString().split('T')[0]}` 
    };

  } catch (error) {
    console.error('Error generating report:', error);
    return { success: false, error: 'Failed to generate report: ' + (error.message || 'Database error') };
  }
}
