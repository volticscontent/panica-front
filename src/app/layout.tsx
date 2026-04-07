import './globals.css';
import Sidebar from '@/components/Sidebar';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'UTMify Hub | Dashboard',
  description: 'Gestão Inteligente de Webhooks Digistore -> UTMify',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <main style={{ 
            flex: 1, 
            marginLeft: '260px', 
            padding: '2rem',
            minHeight: '100vh'
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
