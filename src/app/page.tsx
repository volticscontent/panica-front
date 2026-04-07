'use client';

import { useEffect, useState } from 'react';
import { DollarSign, ShoppingCart, CheckCircle, Package, Activity } from 'lucide-react';
import StatsCard from '@/components/StatsCard';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

interface Stats {
  totalSales: number;
  totalRevenueBRL: number;
  successRate: number;
  activeMappings: number;
}

export default function DashboardHome() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(`${API_URL}/admin/stats`);
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Erro ao buscar stats:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <p style={{ color: 'var(--muted)' }}>Carregando métricas...</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Visão Geral</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Monitoramento em tempo real do Hub UTMify.</p>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '1.5rem' 
      }}>
        <StatsCard 
          label="Receita Estimada (BRL)" 
          value={stats?.totalRevenueBRL.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) || 'R$ 0,00'} 
          icon={<DollarSign size={20} />}
          trend="+5.2%"
          trendType="positive"
        />
        <StatsCard 
          label="Total de Vendas" 
          value={stats?.totalSales || 0} 
          icon={<ShoppingCart size={20} />}
        />
        <StatsCard 
          label="Taxa de Sucesso" 
          value={stats?.successRate || 0} 
          suffix="%"
          icon={<CheckCircle size={20} />}
          trendType={stats && stats.successRate > 90 ? 'positive' : 'neutral'}
        />
        <StatsCard 
          label="Mapeamentos Ativos" 
          value={stats?.activeMappings || 0} 
          icon={<Package size={20} />}
        />
      </div>

      <div className="glass" style={{ padding: '2rem', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: 'var(--muted)' }}>
          <Activity size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
          <p>Seção de Gráficos em breve...</p>
        </div>
      </div>
    </div>
  );
}
