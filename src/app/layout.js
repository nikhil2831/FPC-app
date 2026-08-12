import './globals.css';
import ResponsiveLayout from '@/components/ResponsiveLayout';
import Lightfall from '@/components/Lightfall';

export const metadata = {
  title: 'Krishi OS — Farmer Producer Company Dashboard',
  description: 'AI + BI based intelligence platform for Farmer Producer Companies (Krishi OS). Manage farmers, sales, inventory, recovery and more.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
          <Lightfall
            colors={['#A6C8FF', '#5227FF', '#FF9FFC']}
            backgroundColor="#0a0e1a"
            speed={0.3}
            streakCount={1}
            streakWidth={0.7}
            streakLength={1}
            glow={0.8}
            density={0.2}
            twinkle={0.5}
            zoom={3}
            backgroundGlow={0.4}
            opacity={1}
            mouseInteraction
            mouseStrength={0.5}
            mouseRadius={1}
            color1="#A6C8FF"
            color2="#5227FF"
            color3="#FF9FFC"
          />
        </div>
        <ResponsiveLayout>
          {children}
        </ResponsiveLayout>
      </body>
    </html>
  );
}
