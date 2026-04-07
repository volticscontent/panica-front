'use client';

import { useEffect, useState } from 'react';
import { Plus, ListTree, Package, ArrowRight, Pencil, Trash2, X } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export default function MappingsPage() {
  const [mappings, setMappings] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ digistoreProductId: '', utmifyAccountId: '' });

  const fetchData = async () => {
    try {
      const [mapsRes, accsRes] = await Promise.all([
        fetch(`${API_URL}/admin/mappings`),
        fetch(`${API_URL}/admin/accounts`)
      ]);
      setMappings(await mapsRes.json());
      setAccounts(await accsRes.json());
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.utmifyAccountId) return alert('Selecione uma conta!');
    
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `${API_URL}/admin/mappings/${editId}` : `${API_URL}/admin/mappings`;

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);

      resetForm();
      fetchData();
    } catch (error) {
      console.error('Erro ao salvar mapeamento:', error);
      alert('Erro ao salvar mapeamento. Verifique se o Hub está online.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Excluir este mapeamento?')) return;
    try {
      const res = await fetch(`${API_URL}/admin/mappings/${id}`, { method: 'DELETE' });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.details || `Mensagem desconhecida (Status: ${res.status})`);
      }

      fetchData();
    } catch (error: any) {
      console.error('Erro ao excluir mapeamento:', error);
      alert(`Erro ao excluir: ${error.message}`);
    }
  };

  const handleEdit = (map: any) => {
    setEditId(map.id);
    setFormData({
      digistoreProductId: map.digistoreProductId,
      utmifyAccountId: map.utmifyAccountId
    });
  };

  const resetForm = () => {
    setEditId(null);
    setFormData({ digistoreProductId: '', utmifyAccountId: '' });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Mapeamento de Produtos</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Vincule produtos da Digistore às suas contas UTMify.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        {/* Formulário de Cadastro / Edição */}
        <section className="glass" style={{ padding: '1.5rem', alignSelf: 'start' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {editId ? <Pencil size={18} /> : <Plus size={18} />} 
              {editId ? 'Editar Vínculo' : 'Novo Vínculo'}
            </h3>
            {editId && (
              <button onClick={resetForm} style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', fontSize: '0.75rem' }}>
                <X size={14} /> Cancelar
              </button>
            )}
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>ID do Produto (Digistore)</label>
              <input 
                required
                type="text" 
                placeholder="Ex: 54321" 
                value={formData.digistoreProductId}
                onChange={e => setFormData({...formData, digistoreProductId: e.target.value})}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '8px', color: 'white' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Selecionar Conta UTMify</label>
              <select 
                required
                value={formData.utmifyAccountId}
                onChange={e => setFormData({...formData, utmifyAccountId: e.target.value})}
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', padding: '0.75rem', borderRadius: '8px', color: 'white' }}
              >
                <option value="">Selecione uma conta...</option>
                {accounts.map((acc: any) => (
                  <option key={acc.id} value={acc.id}>{acc.name}</option>
                ))}
              </select>
            </div>
            <button 
              type="submit" 
              style={{ background: editId ? 'var(--accent)' : 'var(--success)', color: 'white', padding: '0.75rem', borderRadius: '8px', fontWeight: '600', marginTop: '1rem' }}
            >
              {editId ? 'Salvar Alterações' : 'Vincular Produto'}
            </button>
          </form>
        </section>

        {/* Lista de Mapeamentos */}
        <section className="glass" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ListTree size={18} /> Vínculos Ativos
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mappings.map((map: any) => (
              <div key={map.id} style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Digistore</span>
                    <span style={{ fontWeight: '600', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Package size={16} /> {map.digistoreProductId}
                    </span>
                  </div>
                  <ArrowRight size={16} style={{ color: 'var(--muted)', opacity: 0.5 }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--muted)', textTransform: 'uppercase' }}>Destino (UTMify)</span>
                    <span style={{ color: 'var(--accent)', fontWeight: '500' }}>{map.utmifyAccount.name}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    onClick={() => handleEdit(map)}
                    style={{ padding: '0.4rem', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: 'var(--muted)' }}
                  >
                    <Pencil size={16} />
                  </button>
                  <button 
                    onClick={() => handleDelete(map.id)}
                    style={{ padding: '0.4rem', borderRadius: '6px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
            {mappings.length === 0 && !loading && (
              <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '2rem' }}>Nenhum mapeamento ativo.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
