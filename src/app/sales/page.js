import SalesClient from './SalesClient';
import { getMonthlyRevenue, getVillageSales, getTopProducts } from '@/lib/data-fetchers';

export default async function SalesPage() {
  const [
    monthlyRevenue,
    villageSales,
    topProducts
  ] = await Promise.all([
    getMonthlyRevenue(),
    getVillageSales(),
    getTopProducts()
  ]);

  return (
    <SalesClient 
      monthlyRevenue={monthlyRevenue}
      villageSales={villageSales}
      topProducts={topProducts}
    />
  );
}
