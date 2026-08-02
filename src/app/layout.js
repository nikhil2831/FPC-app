import './globals.css';
import ResponsiveLayout from '@/components/ResponsiveLayout';

export const metadata = {
  title: 'Krishi OS — Farmer Producer Company Dashboard',
  description: 'AI + BI based intelligence platform for Farmer Producer Companies (Krishi OS). Manage farmers, sales, inventory, recovery and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ResponsiveLayout>
          {children}
        </ResponsiveLayout>
      </body>
    </html>
  );
}
