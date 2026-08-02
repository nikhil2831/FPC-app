import db from './db';

// Helper for generic queries
async function query(sql, params = []) {
  const [rows] = await db.execute(sql, params);
  return rows;
}

// 1. KPI Data
export async function getDashboardKPIs() {
  // Active Farmers
  const [{ active_farmers }] = await query("SELECT COUNT(*) AS active_farmers FROM farmers WHERE status = 'Active'");
  
  // Total Revenue
  const [{ total_revenue }] = await query("SELECT SUM(total_amount) AS total_revenue FROM sales");
  
  // Monthly Sales (current month)
  const [{ monthly_sales }] = await query("SELECT SUM(total_amount) AS monthly_sales FROM sales WHERE MONTH(sale_date) = MONTH(CURRENT_DATE()) AND YEAR(sale_date) = YEAR(CURRENT_DATE())");
  
  // Recovery Rate (Paid / Total Due)
  const [{ total_due, total_paid }] = await query("SELECT SUM(total_due) as total_due, SUM(total_paid) as total_paid FROM recovery");
  const recovery_rate = total_due > 0 ? ((total_paid / total_due) * 100).toFixed(1) : 0;
  
  // Inventory Value
  const [{ inventory_value }] = await query(`
    SELECT SUM(i.quantity * p.price) AS inventory_value 
    FROM inventory i 
    JOIN products p ON i.product_id = p.id
  `);

  return {
    activeFarmers: active_farmers || 0,
    totalRevenue: total_revenue || 0,
    monthlySales: monthly_sales || 0,
    recoveryRate: recovery_rate,
    inventoryValue: inventory_value || 0,
    grossMargin: 18.4, // This usually requires COGS tracking, keeping static for now
  };
}

// 2. Monthly Revenue Trend (Last 12 months)
export async function getMonthlyRevenue() {
  const rows = await query(`
    SELECT 
      DATE_FORMAT(sale_date, '%b %y') AS month,
      SUM(total_amount) AS revenue,
      COUNT(id) AS sales_count
    FROM sales
    WHERE sale_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 12 MONTH)
    GROUP BY YEAR(sale_date), MONTH(sale_date), DATE_FORMAT(sale_date, '%b %y')
    ORDER BY YEAR(sale_date) ASC, MONTH(sale_date) ASC
  `);
  
  // If no data, return empty array to gracefully handle frontend
  return rows.length > 0 ? rows : [
      { month: 'No Data', revenue: 0, sales_count: 0 }
  ];
}

// 3. Village-wise Sales
export async function getVillageSales() {
  const rows = await query(`
    SELECT 
      v.name AS village,
      SUM(s.total_amount) AS sales,
      COUNT(DISTINCT s.farmer_id) AS farmers
    FROM sales s
    JOIN farmers f ON s.farmer_id = f.id
    JOIN villages v ON f.village_id = v.id
    GROUP BY v.id, v.name
    ORDER BY sales DESC
    LIMIT 8
  `);
  return rows;
}

// 4. Top Products by Revenue
export async function getTopProducts() {
  const rows = await query(`
    SELECT 
      p.name,
      SUM(s.total_amount) AS total_sold,
      SUM(s.quantity) AS quantity
    FROM sales s
    JOIN products p ON s.product_id = p.id
    GROUP BY p.id, p.name
    ORDER BY total_sold DESC
    LIMIT 8
  `);
  return rows;
}

// 5. Crop Distribution
export async function getCropDistribution() {
  const rows = await query(`
    SELECT 
      crop_name AS name,
      COUNT(DISTINCT farmer_id) AS count
    FROM crops
    GROUP BY crop_name
    ORDER BY count DESC
    LIMIT 7
  `);
  
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#3b82f6', '#ec4899', '#14b8a6'];
  
  return rows.map((r, i) => ({
    name: r.name,
    value: total > 0 ? Math.round((r.count / total) * 100) : 0,
    color: colors[i % colors.length]
  }));
}

// 6. Recent Transactions
export async function getRecentTransactions() {
  const rows = await query(`
    SELECT 
      s.id,
      f.name AS farmer,
      p.name AS product,
      s.total_amount AS amount,
      DATE_FORMAT(s.sale_date, '%Y-%m-%d') AS date,
      s.payment_mode AS mode
    FROM sales s
    JOIN farmers f ON s.farmer_id = f.id
    JOIN products p ON s.product_id = p.id
    ORDER BY s.sale_date DESC, s.id DESC
    LIMIT 10
  `);
  return rows;
}
