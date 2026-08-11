import InputPurchaseClient from './InputPurchaseClient';

export const metadata = {
  title: 'Input Purchase — Krishi OS',
  description: 'View and filter all agri-input purchase records by financial year, product, and supplier.',
};

export default function InputPurchasePage() {
  return <InputPurchaseClient />;
}
