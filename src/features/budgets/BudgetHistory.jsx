import React from 'react';
import { FileText, Download, Trash2, Calendar, History, Eye, Edit2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const BudgetHistory = ({ budgets, onDeleteBudget, onPreviewBudget, onEditBudget, onUpdateStatus }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Aprovado': return { bg: '#dcfce7', text: '#166534', icon: CheckCircle };
      case 'Rejeitado': return { bg: '#fee2e2', text: '#991b1b', icon: XCircle };
      default: return { bg: '#f1f5f9', text: '#475569', icon: Clock };
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>Histórico de Orçamentos</h1>
      </div>

      <div className="card" style={{ padding: 0 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Cliente</th>
              <th>Status</th>
              <th>Valor Total</th>
              <th style={{ width: '150px' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map((budget) => {
              const status = getStatusColor(budget.status);
              return (
                <tr key={budget.id}>
                  <td data-label="Data">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                      <Calendar size={16} />
                      {format(new Date(budget.date), "dd/MM/yyyy")}
                    </div>
                  </td>
                  <td data-label="Cliente" style={{ fontWeight: 600 }}>{budget.client?.name}</td>
                  <td data-label="Status">
                    <select 
                      value={budget.status || 'Pendente'}
                      onChange={(e) => onUpdateStatus(budget.id, e.target.value)}
                      style={{
                        padding: '0.3rem 0.6rem',
                        borderRadius: '6px',
                        border: 'none',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        backgroundColor: status.bg,
                        color: status.text,
                        cursor: 'pointer'
                      }}
                    >
                      <option value="Pendente">Pendente</option>
                      <option value="Aprovado">Aprovado</option>
                      <option value="Rejeitado">Rejeitado</option>
                    </select>
                  </td>
                  <td data-label="Valor Total" style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>
                    R$ {budget.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td data-label="Ações">
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: '0.4rem', color: 'var(--primary-blue)' }} 
                        title="Editar Orçamento"
                        onClick={() => onEditBudget(budget)}
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: '0.4rem', color: 'var(--primary-blue)' }} 
                        title="Imprimir / Visualizar PDF"
                        onClick={() => onPreviewBudget(budget)}
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="btn btn-outline" 
                        style={{ padding: '0.4rem', color: '#ef4444' }} 
                        title="Excluir"
                        onClick={() => onDeleteBudget(budget.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {budgets.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  <History size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                  <p>Nenhum orçamento encontrado.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
