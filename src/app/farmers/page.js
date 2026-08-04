import FarmersClient from './FarmersClient';
import { getFarmers } from '@/lib/data-fetchers';

export default async function FarmersPage({ searchParams }) {
  // Await searchParams in Next.js 15 (if needed, but usually passed as a promise in 15 or plain object in <15. We await it to be safe or use it directly depending on the version. Since Next 15 it's a promise, we await it.)
  const params = await searchParams;
  
  const search = params?.search || '';
  const village = params?.village || 'all';
  const page = parseInt(params?.page) || 1;
  const limit = 20;

  const data = await getFarmers({ search, village, page, limit });

  return (
    <FarmersClient 
      initialData={data} 
      searchParams={{ search, village, page, limit }} 
    />
  );
}
