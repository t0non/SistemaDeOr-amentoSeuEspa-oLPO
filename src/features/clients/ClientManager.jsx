import React, { useState } from 'react';
import { Plus, UserPlus, Trash2, Edit2 } from 'lucide-react';

export const ClientManager = ({ clients, onAddClient, onDeleteClient }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: '', document: '', address: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddClient({ ...formData, id: Date.now() });
    setFormData({ name: '', document: '', address: '', email: '' });
    setIsAdding(false);
  };

  return (
    <div>
      <div className="responsive-header">
        <h1>Clientes</h1>
        <button className="btn btn-primary" onClick={() => setIsAdding(!isAdding)}>
          <UserPlus size={20} />
          Novo Cliente
        </button>
      </div>

      {isAdding && (
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Cadastrar Novo Cliente</h3>
          <form onSubmit={handleSubmit}>
            <div className="responsive-grid">
              <div className="form-group">
                <label className="label">Nome / Razão Social</label>
                <input
                  className="input"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Arq. Thabata"
                />
              </div>
              <div className="form-group">
                <label className="label">CPF / CNPJ</label>
                <input
                  className="input"
                  value={formData.document}
                  onChange={(e) => setFormData({ ...formData, document: e.target.value })}
                  placeholder="00.000.000/0001-00"
                />
              </div>
            </div>
            <div className="form-group">
              <label className="label">Endereço Completo</label>
              <input
                className="input"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Rua, Número, Bairro, Cidade, CEP"
              />
            </div>
            <div className="form-group">
              <label className="label">E-mail</label>
              <input
                className="input"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="cliente@email.com"
              />
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-outline" onClick={() => setIsAdding(false)}>Cancelar</button>
              <button type="submit" className="btn btn-primary">Salvar Cliente</button>
            </div>
          </form>
        </div>
      )}

      <div className="card table-responsive" style={{ padding: 0 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Documento</th>
              <th>Endereço</th>
              <th style={{ width: '100px' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id}>
                <td data-label="Nome" style={{ fontWeight: 500 }}>{client.name}</td>
                <td data-label="Documento" style={{ color: 'var(--text-muted)' }}>{client.document || '-'}</td>
                <td data-label="Endereço" style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{client.address || '-'}</td>
                <td data-label="Ações">
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline" style={{ padding: '0.4rem' }} title="Editar">
                      <Edit2 size={16} />
                    </button>
                    <button 
                      className="btn btn-outline" 
                      style={{ padding: '0.4rem', color: '#ef4444' }} 
                      title="Excluir"
                      onClick={() => onDeleteClient(client.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {clients.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Nenhum cliente cadastrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};
