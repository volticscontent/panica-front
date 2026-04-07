'use client';

import { useEffect, useState } from 'react';
import { Plus, Users, Key, Globe, Pencil, Trash2, X, Target, Copy } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
const DEFAULT_URL = 'https://api.utmify.com.br/api-credentials/orders';

export default function AccountsPage() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    apiKey: '', 
    webhookUrl: DEFAULT_URL,
    pixelId: '' 
  });

  const fetchAccounts = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/accounts`);
      const data = await res.json();
      setAccounts(data);
    } catch (error) {
      console.error('Erro ao buscar contas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API_URL}/admin/accounts/${editId}` : `${API_URL}/admin/accounts`;
    
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.details || `Mensagem desconhecida (Status: ${res.status})`);
      }

      resetForm();
      fetchAccounts();
    } catch (error: any) {
      console.error('Erro ao salvar conta:', error);
      alert(`Erro ao salvar: ${error.message}`);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta conta?')) return;
    try {
      const res = await fetch(`${API_URL}/admin/accounts/${id}`, { method: 'DELETE' });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.details || `Mensagem desconhecida (Status: ${res.status})`);
      }

      fetchAccounts();
    } catch (error: any) {
      console.error('Erro ao excluir conta:', error);
      alert(`Erro ao excluir: ${error.message}`);
    }
  };

  const handleEdit = (acc: any) => {
    setEditId(acc.id);
    setFormData({
      name: acc.name,
      apiKey: acc.apiKey,
      webhookUrl: acc.webhookUrl || DEFAULT_URL,
      pixelId: acc.pixelId || ''
    });
  };

  const resetForm = () => {
    setEditId(null);
    setFormData({ name: '', apiKey: '', webhookUrl: DEFAULT_URL, pixelId: '' });
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Contas UTMify</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Configure os destinos e o rastreamento (PIXEL) das suas vendas.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        {/* Formulário */}
        <section className="glass" style={{ padding: '1.5rem', alignSelf: 'start' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {editId ? <Pencil size={18} /> : <Plus size={18} />} 
              {editId ? 'Editar Conta' : 'Nova Conta'}
            </h3>
            {editId && (
              <button onClick={resetForm} style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', fontSize: '0.75rem' }}>
                <X size={14} /> Cancelar
              </button>
            )}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Nome da Conta</label>
              <input 
                required
                type="text" 
                placeholder="Ex: Loja Principal" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Pixel ID (XCOD)</label>
              <input 
                type="text" 
                placeholder="Ex: 69c6f66..." 
                value={formData.pixelId}
                onChange={e => setFormData({...formData, pixelId: e.target.value})}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '8px', color: 'white' }}
              />
              <span style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>Obrigatório para exibir conversões no painel.</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Chave de API (UTMify)</label>
              <input 
                required
                type="text" 
                placeholder="tokens_..." 
                value={formData.apiKey}
                onChange={e => setFormData({...formData, apiKey: e.target.value})}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>URL do Webhook (UTMify)</label>
              <input 
                required
                type="url" 
                value={formData.webhookUrl}
                onChange={e => setFormData({...formData, webhookUrl: e.target.value})}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <button 
              type="submit" 
              style={{ background: editId ? 'var(--accent)' : 'var(--success)', color: 'white', padding: '0.75rem', borderRadius: '8px', fontWeight: '600', marginTop: '1rem' }}
            >
              {editId ? 'Salvar Alterações' : 'Adicionar Conta'}
            </button>
          </form>
        </section>

        {/* Lista */}
        <section className="glass" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={18} /> Contas Cadastradas
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {accounts.map((acc: any) => (
              <div key={acc.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem' }}>{acc.name}</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Target size={14} /> Pixel: {acc.pixelId || 'Não Config.'}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Key size={14} /> API Key OK</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Globe size={14} /> Webhook Pronto</span>
                    </div>

                    {/* TikTok Tracking Snippet */}
                    <div style={{ 
                      marginTop: '1rem', 
                      background: 'rgba(0,0,0,0.2)', 
                      padding: '0.75rem', 
                      borderRadius: '8px', 
                      border: '1px solid var(--card-border)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.5rem'
                    }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--muted)', fontWeight: '600', textTransform: 'uppercase' }}>Tracking Link TikTok</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <code style={{ 
                          fontSize: '0.75rem', 
                          color: 'var(--success)', 
                          wordBreak: 'break-all',
                          flex: 1,
                          opacity: 0.8
                        }}>
                          ?utm_source={acc.name}&utm_campaign=__CAMPAIGN_NAME__|__CAMPAIGN_ID__&utm_medium=__AID_NAME__|__AID__&utm_content=__CID_NAME__|__CID__&utm_term=__PLACEMENT__&utm_id=__CAMPAIGN_ID__
                        </code>
                        <button 
                          onClick={() => {
                            const text = `?utm_source=${acc.name}&utm_campaign=__CAMPAIGN_NAME__|__CAMPAIGN_ID__&utm_medium=__AID_NAME__|__AID__&utm_content=__CID_NAME__|__CID__&utm_term=__PLACEMENT__&utm_id=__CAMPAIGN_ID__`;
                            navigator.clipboard.writeText(text);
                            alert(`📋 UTM de "${acc.name}" copiada!`);
                          }}
                          style={{ 
                            padding: '0.4rem', 
                            borderRadius: '6px', 
                            background: 'var(--accent)', 
                            color: 'white',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                          title="Copiar Link de Rastreio"
                        >
                          <Copy size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button 
                      onClick={() => handleEdit(acc)}
                      style={{ padding: '0.4rem', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: 'var(--muted)' }}
                    >
                      <Pencil size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(acc.id)}
                      style={{ padding: '0.4rem', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {accounts.length === 0 && !loading && (
              <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem' }}>Nenhuma conta cadastrada.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
