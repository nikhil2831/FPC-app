import DashboardClient from '@/components/DashboardClient';
import { 
  getDashboardKPIs, 
  getMonthlyRevenue, 
  getVillageSales, 
  getTopProducts, 
  getCropDistribution, 
  getRecentTransactions 
} from '@/lib/data-fetchers';

// This is a Next.js Server Component
export default async function Dashboard() {
  
  // Fetch all data concurrently for better performance
  const [
    kpiData,
    monthlyRevenue,
    villageSales,
    topProducts,
    cropDistribution,
    recentTransactions
  ] = await Promise.all([
    getDashboardKPIs(),
    getMonthlyRevenue(),
    getVillageSales(),
    getTopProducts(),
    getCropDistribution(),
    getRecentTransactions(),
  ]);

  return (
    <DashboardClient 
      kpiData={kpiData}
      monthlyRevenue={monthlyRevenue}
      villageSales={villageSales}
      topProducts={topProducts}
      cropDistribution={cropDistribution}
      recentTransactions={recentTransactions}
    />
  );
}
