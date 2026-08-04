import RecoveryClient from './RecoveryClient';
import db from '@/lib/db';

export default async function RecoveryPage(props) {
  const searchParams = await props.searchParams;
  const page = parseInt(searchParams?.page || '1', 10);
  const search = searchParams?.search || '';
  const statusFilter = searchParams?.status || 'all';
  const limit = 10;
  const offset = (page - 1) * limit;

  let recovery = [];
  let totalRows = 0;
  let totalDue = 0;
  let totalPaid = 0;
  let totalBalance = 0;
  let overdueBalance = 0;
  let statusData = [
    { name: 'Paid', value: 0, color: '#10b981' },
    { name: 'Partial', value: 0, color: '#f59e0b' },
    { name: 'Pending', value: 0, color: '#3b82f6' },
  ];
  let agingBuckets = [
    { label: '0-30 Days', min: 0, max: 30, amount: 0, count: 0, color: 'text-blue-400' },
    { label: '30-90 Days', min: 30, max: 90, amount: 0, count: 0, color: 'text-amber-400' },
    { label: '90-180 Days', min: 90, max: 180, amount: 0, count: 0, color: 'text-orange-400' },
    { label: '180+ Days', min: 180, max: 9999, amount: 0, count: 0, color: 'text-red-400' },
  ];

  const statusExpr = `
    CASE 
      WHEN payment_status = 'Credit' THEN 'Pending'
      WHEN payment_status IS NOT NULL AND payment_status != '' THEN payment_status
      WHEN CAST(dues_amount AS DECIMAL) > 0 AND CAST(received_amount AS DECIMAL) > 0 THEN 'Partial'
      WHEN CAST(dues_amount AS DECIMAL) > 0 THEN 'Pending'
      ELSE 'Paid'
    END
  `;

  try {
    // Run all stats queries in parallel instead of fetching all rows
    const [
      [totalsResult],
      [statusResult],
      [agingResult]
    ] = await Promise.all([
      // 1. Aggregate totals — one fast query instead of fetching all rows
      db.execute(`
        SELECT 
          COALESCE(SUM(invoice_amount), 0) as totalDue,
          COALESCE(SUM(received_amount), 0) as totalPaid,
          COALESCE(SUM(dues_amount), 0) as totalBalance,
          COALESCE(SUM(CASE WHEN dues_amount > 0 THEN dues_amount ELSE 0 END), 0) as overdueBalance
        FROM input_sales 
        WHERE farmer_name IS NOT NULL AND farmer_name != ''
      `),
      // 2. Status counts — one fast GROUP BY
      db.execute(`
        SELECT (${statusExpr}) as status, COUNT(*) as cnt
        FROM input_sales
        WHERE farmer_name IS NOT NULL AND farmer_name != ''
        GROUP BY status
      `),
      // 3. Aging buckets — one fast query with CASE
      db.execute(`
        SELECT 
          CASE 
            WHEN DATEDIFF(CURDATE(), date) < 30 THEN '0-30'
            WHEN DATEDIFF(CURDATE(), date) < 90 THEN '30-90'
            WHEN DATEDIFF(CURDATE(), date) < 180 THEN '90-180'
            ELSE '180+'
          END as bucket,
          COALESCE(SUM(dues_amount), 0) as amount,
          COUNT(*) as cnt
        FROM input_sales
        WHERE farmer_name IS NOT NULL AND farmer_name != '' AND dues_amount > 0
        GROUP BY bucket
      `)
    ]);

    // Map totals
    totalDue = Number(totalsResult[0]?.totalDue || 0);
    totalPaid = Number(totalsResult[0]?.totalPaid || 0);
    totalBalance = Number(totalsResult[0]?.totalBalance || 0);
    overdueBalance = Number(totalsResult[0]?.overdueBalance || 0);

    // Map status counts
    statusResult.forEach(r => {
      const s = statusData.find(s => s.name === r.status);
      if (s) s.value = Number(r.cnt);
    });

    // Map aging
    const bucketMap = { '0-30': 0, '30-90': 1, '90-180': 2, '180+': 3 };
    agingResult.forEach(r => {
      const idx = bucketMap[r.bucket];
      if (idx !== undefined) {
        agingBuckets[idx].amount = Number(r.amount);
        agingBuckets[idx].count = Number(r.cnt);
      }
    });

    // 4. Paginated filtered data for the table
    let baseQuery = `
      FROM input_sales 
      WHERE farmer_name IS NOT NULL AND farmer_name != ''
    `;
    const queryParams = [];

    if (search) {
      baseQuery += ` AND (farmer_name LIKE ? OR village LIKE ?)`;
      queryParams.push(`%${search}%`, `%${search}%`);
    }

    if (statusFilter !== 'all') {
      baseQuery += ` AND (${statusExpr}) = ?`;
      queryParams.push(statusFilter);
    }

    // Run count and data queries in parallel
    const [[countRows], [dataRows]] = await Promise.all([
      db.query(`SELECT COUNT(*) as total ${baseQuery}`, queryParams),
      db.query(`
        SELECT id, farmer_name as farmer, village, invoice_amount as total_due, 
               received_amount as paid, dues_amount as balance, date,
               (${statusExpr}) as status
        ${baseQuery}
        ORDER BY date DESC
        LIMIT ? OFFSET ?
      `, [...queryParams, limit, offset])
    ]);

    totalRows = Number(countRows[0]?.total || 0);

    const now = new Date();
    recovery = dataRows.map(r => ({
      ...r,
      days_overdue: Math.max(0, Math.ceil((now - new Date(r.date)) / (1000 * 60 * 60 * 24)))
    }));

  } catch (error) {
    console.error('Failed to fetch recovery data', error);
  }

  return (
    <RecoveryClient 
      recovery={JSON.parse(JSON.stringify(recovery))}
      totalDue={totalDue}
      totalPaid={totalPaid}
      totalBalance={totalBalance}
      overdueBalance={overdueBalance}
      statusData={statusData}
      agingBuckets={agingBuckets}
      totalRows={totalRows}
      currentPage={page}
      limit={limit}
      currentSearch={search}
      currentStatus={statusFilter}
    />
  );
}
