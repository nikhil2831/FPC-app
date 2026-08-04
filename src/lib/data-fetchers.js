import db from './db';

async function query(sql, params = []) {
  const [rows] = await db.execute(sql, params);
  return rows;
}

// 1. KPI Data
export async function getDashboardKPIs() {
  try {
    // Single optimized query instead of 5 separate ones
    const [[result]] = await db.execute(`
      SELECT 
        (SELECT COUNT(*) FROM farmers_shareholders) as active_farmers,
        (SELECT COALESCE(SUM(received_amount), 0) FROM input_sales) as input_rev,
        (SELECT COALESCE(SUM(net_received_amount), 0) FROM output_sales) as output_rev,
        (SELECT COALESCE(SUM(received_amount), 0) FROM input_sales WHERE date >= (SELECT DATE_SUB(MAX(date), INTERVAL 30 DAY) FROM input_sales)) as recent_sales,
        (SELECT COALESCE(SUM(dues_amount), 0) FROM input_sales) as total_due,
        (SELECT COALESCE(SUM(received_amount), 0) FROM input_sales) as total_paid,
        (SELECT COALESCE(SUM(net_invoice_value), 0) FROM input_purchases) as inventory_value
    `);
    
    const total_revenue = (Number(result.input_rev) || 0) + (Number(result.output_rev) || 0);
    const due = Number(result.total_due) || 0;
    const paid = Number(result.total_paid) || 0;
    const recovery_rate = (paid + due) > 0 ? ((paid / (paid + due)) * 100).toFixed(1) : 100;
    
    return {
      activeFarmers: Number(result.active_farmers) || 0,
      totalRevenue: total_revenue,
      monthlySales: Number(result.recent_sales) || 0,
      recoveryRate: recovery_rate,
      inventoryValue: Number(result.inventory_value) || 0,
      grossMargin: 18.4,
    };
  } catch(e) {
    console.error(e);
    return { activeFarmers: 0, totalRevenue: 0, monthlySales: 0, recoveryRate: 0, inventoryValue: 0, grossMargin: 0 };
  }
}

// 2. Monthly Revenue Trend
export async function getMonthlyRevenue() {
  try {
    const rows = await query(`
      SELECT 
        DATE_FORMAT(date, '%b %y') AS month,
        SUM(received_amount) AS revenue,
        COUNT(id) AS sales_count
      FROM input_sales
      WHERE date IS NOT NULL
      GROUP BY YEAR(date), MONTH(date), DATE_FORMAT(date, '%b %y')
      ORDER BY YEAR(date) ASC, MONTH(date) ASC
    `);
    
    return rows.length > 0 ? rows : [{ month: 'No Data', revenue: 0, sales_count: 0 }];
  } catch(e) {
    return [{ month: 'No Data', revenue: 0, sales_count: 0 }];
  }
}

// 3. Village-wise Sales
export async function getVillageSales() {
  try {
    return await query(`
      SELECT 
        village,
        SUM(received_amount) AS sales,
        COUNT(DISTINCT farmer_name) AS farmers
      FROM input_sales
      WHERE village IS NOT NULL AND village != ''
      GROUP BY village
      ORDER BY sales DESC
      LIMIT 8
    `);
  } catch(e) {
    return [];
  }
}

// 4. Top Products by Revenue
export async function getTopProducts() {
  try {
    return await query(`
      SELECT 
        product_name as name,
        SUM(received_amount) AS total_sold,
        SUM(no_of_packets) AS quantity
      FROM input_sales
      WHERE product_name IS NOT NULL AND product_name != ''
      GROUP BY product_name
      ORDER BY total_sold DESC
      LIMIT 8
    `);
  } catch(e) {
    return [];
  }
}

// 5. Crop Distribution
export async function getCropDistribution() {
  try {
    const rows = await query(`
      SELECT 
        produce_name AS name,
        COUNT(DISTINCT farmer_name) AS count
      FROM output_purchases
      WHERE produce_name IS NOT NULL AND produce_name != ''
      GROUP BY produce_name
      ORDER BY count DESC
      LIMIT 7
    `);
    
    const total = rows.reduce((sum, row) => sum + Number(row.count), 0);
    const colors = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#3b82f6', '#ec4899', '#14b8a6'];
    
    return rows.map((r, i) => ({
      name: r.name,
      value: total > 0 ? Math.round((Number(r.count) / total) * 100) : 0,
      color: colors[i % colors.length]
    }));
  } catch(e) {
    return [];
  }
}

// 6. Recent Transactions
export async function getRecentTransactions() {
  try {
    return await query(`
      SELECT 
        id,
        farmer_name AS farmer,
        product_name AS product,
        received_amount AS amount,
        DATE_FORMAT(date, '%Y-%m-%d') AS date,
        payment_status AS mode
      FROM input_sales
      WHERE date IS NOT NULL
      ORDER BY date DESC, id DESC
      LIMIT 10
    `);
  } catch(e) {
    return [];
  }
}

// 7. Paginated Farmers with Server-Side Filters
export async function getFarmers({ search = '', village = 'all', page = 1, limit = 20 }) {
  try {
    let whereClauses = ["member_name IS NOT NULL AND member_name != ''"];
    let params = [];

    if (search) {
      whereClauses.push("(LOWER(member_name) LIKE LOWER(?) OR mobile LIKE ?)");
      params.push(`%${search}%`, `%${search}%`);
    }

    if (village && village !== 'all') {
      whereClauses.push("village = ?");
      params.push(village);
    }

    const whereString = `WHERE ${whereClauses.join(' AND ')}`;
    const offset = (page - 1) * limit;

    // Run aggregations, villages, and paginated data in parallel
    const [
      [aggRows],
      [villageRows],
      [farmers]
    ] = await Promise.all([
      db.execute(`
        SELECT 
          COUNT(*) as totalCount,
          COALESCE(SUM(no_of_shares), 0) as totalShares,
          COALESCE(SUM(share_capital_value), 0) as totalCapital
        FROM farmers_shareholders
        ${whereString}
      `, params),
      db.execute(`
        SELECT DISTINCT village 
        FROM farmers_shareholders 
        WHERE village IS NOT NULL AND village != ''
        ORDER BY village ASC
      `),
      db.execute(`
        SELECT * FROM farmers_shareholders
        ${whereString}
        ORDER BY member_name ASC
        LIMIT ${Number(limit)} OFFSET ${Number(offset)}
      `, params)
    ]);

    return {
      farmers: JSON.parse(JSON.stringify(farmers)),
      totalCount: Number(aggRows[0].totalCount || 0),
      totalShares: Number(aggRows[0].totalShares || 0),
      totalCapital: Number(aggRows[0].totalCapital || 0),
      uniqueVillages: villageRows.map(row => row.village)
    };
  } catch (error) {
    console.error('Failed to fetch paginated farmers:', error);
    return {
      farmers: [],
      totalCount: 0,
      totalShares: 0,
      totalCapital: 0,
      uniqueVillages: []
    };
  }
}
