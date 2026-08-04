import InventoryClient from './InventoryClient';
import db from '@/lib/db';

export default async function InventoryPage(props) {
  const searchParams = await props.searchParams;
  const page = parseInt(searchParams?.page || '1', 10);
  const search = searchParams?.search || '';
  const category = searchParams?.category || 'all';
  const limit = 10;
  const offset = (page - 1) * limit;

  let inventory = [];
  let totalRows = 0;
  let totalValue = 0;
  let totalItems = 0;
  let categoryData = [];
  let categories = [];

  try {
    // 1. Get distinct categories
    const [catRows] = await db.execute(`
      SELECT DISTINCT product_type 
      FROM input_purchases 
      WHERE product_name IS NOT NULL AND product_name != '' 
        AND product_type IS NOT NULL AND product_type != ''
      ORDER BY product_type
    `);
    categories = catRows.map(r => r.product_type);

    // 2. Get overall stats for dashboard
    const [statsRows] = await db.execute(`
      SELECT 
          COUNT(DISTINCT product_name) as totalItems,
          SUM(CAST(net_invoice_value AS DECIMAL(15,2))) as totalValue
      FROM input_purchases
      WHERE product_name IS NOT NULL AND product_name != ''
    `);
    totalItems = Number(statsRows[0]?.totalItems || 0);
    totalValue = Number(statsRows[0]?.totalValue || 0);

    // 3. Get category-wise data for the chart
    const [chartRows] = await db.execute(`
      SELECT 
          product_type as name,
          SUM(CAST(net_invoice_value AS DECIMAL(15,2))) as value,
          COUNT(DISTINCT product_name) as count
      FROM input_purchases
      WHERE product_name IS NOT NULL AND product_name != ''
        AND product_type IS NOT NULL AND product_type != ''
      GROUP BY product_type
    `);
    categoryData = JSON.parse(JSON.stringify(chartRows));

    // 4. Build the paginated & filtered query
    let baseQuery = `
      FROM input_purchases
      WHERE product_name IS NOT NULL AND product_name != ''
    `;
    const queryParams = [];

    if (category !== 'all') {
      baseQuery += ` AND product_type = ?`;
      queryParams.push(category);
    }
    if (search) {
      baseQuery += ` AND product_name LIKE ?`;
      queryParams.push(`%${search}%`);
    }

    // Get filtered total count
    const countQuery = `SELECT COUNT(DISTINCT product_name) as total ${baseQuery}`;
    const [countRows] = await db.execute(countQuery, queryParams);
    totalRows = Number(countRows[0]?.total || 0);

    // Get paginated data
    const dataQuery = `
      SELECT 
          product_name, 
          MAX(brand_name) as brand, 
          MAX(pack_size) as pack_size, 
          MAX(product_type) as product_type, 
          SUM(CAST(packets AS DECIMAL(10,2))) as quantity, 
          SUM(CAST(net_invoice_value AS DECIMAL(15,2))) as total_value
      ${baseQuery}
      GROUP BY product_name
      ORDER BY product_name
      LIMIT ? OFFSET ?
    `;
    
    // We use db.query here because db.execute with LIMIT/OFFSET parameters sometimes requires explicit type casting in mysql2, but query handles it smoothly.
    const [dataRows] = await db.query(dataQuery, [...queryParams, limit, offset]);
    
    inventory = JSON.parse(JSON.stringify(dataRows));

  } catch (error) {
    console.error('Failed to fetch inventory', error);
  }

  return (
    <InventoryClient 
      inventory={inventory} 
      categories={categories}
      categoryData={categoryData}
      totalValue={totalValue}
      totalItems={totalItems}
      totalRows={totalRows}
      currentPage={page}
      limit={limit}
      currentSearch={search}
      currentCategory={category}
    />
  );
}
