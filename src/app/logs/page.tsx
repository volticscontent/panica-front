'use client';

import { useEffect, useState } from 'react';
import LogTable from '@/components/LogTable';
import { RefreshCw } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export default function LogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/admin/logs`);
      const data = await res.json();
      setLogs(data);
    } catch (error) {
      console.error('Erro ao buscar logs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Logs de Vendas</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Histórico detalhado de webhooks processados.</p>
        </div>
        <button 
          onClick={fetchLogs} 
          disabled={loading}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            padding: '0.5rem 1rem', 
            borderRadius: '8px', 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--card-border)',
            color: 'white',
            fontSize: '0.85rem'
          }}
        >
          <RefreshCw size={16} className={loading ? 'spin' : ''} />
          {loading ? 'Atualizando...' : 'Atualizar'}
        </button>
      </header>

      <LogTable logs={logs} />

      <style jsx>{`
        .spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
