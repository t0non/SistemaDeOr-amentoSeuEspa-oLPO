import React, { useState } from 'react';
import { PlusCircle, MinusCircle, Wallet, Trash2, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, startOfMonth, endOfMonth, isWithinInterval, addMonths, subMonths } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const FinanceManager = ({ transactions, onAddTransaction, onDeleteTransaction }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ description: '', amount: '', type: 'income', date: '' });
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  const monthStart = startOfMonth(selectedMonth);
  const monthEnd = endOfMonth(selectedMonth);

  const filteredTransactions = transactions.filter(t => {
    const tDate = new Date(t.date);
    return isWithinInterval(tDate, { start: monthStart, end: monthEnd });
  });

  const incomes = filteredTransactions.filter(t => t.type === 'income').reduce((acc, t) => acc + Number(t.amount || 0), 0);
  const expenses = filteredTransactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + Number(t.amount || 0), 0);
  const balance = incomes - expenses;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTransaction({
      description: formData.description,
      amount: parseFloat(formData.amount),
      type: formData.type,
      date: formData.date || new Date().toISOString()
    });
    setFormData({ description: '', amount: '', type: 'income', date: '' });
    setIsAdding(false);
  };

  const handlePrevMonth = () => setSelectedMonth(subMonths(selectedMonth, 1));
  const handleNextMonth = () => setSelectedMonth(addMonths(selectedMonth, 1));

  return (
    <div>
      <div className="responsive-header">
        <h1>Fluxo de Caixa</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-primary" onClick={() => setIsAdding(!isAdding)}>
            <PlusCircle size={20} />
            Lançar
          </button>
        </div>
      </div>

      {/* Seletor de Mês */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', padding: '1rem 1.5rem' }}>
        <button className="btn btn-outline" onClick={handlePrevMonth} style={{ padding: '0.5rem' }}>
          <ChevronLeft size={24} />
        </button>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ margin: 0, textTransform: 'capitalize' }}>
            {format(selectedMonth, 'MMMM yyyy', { locale: ptBR })}
          </h2>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Resumo do Mês</span>
        </div>
        <button className="btn btn-outline" onClick={handleNextMonth} style={{ padding: '0.5rem' }}>
          <ChevronRight size={24} />
        </button>
      </div>

      <div className="responsive-grid" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '4px solid var(--primary-green)' }}>
          <div style={{ background: 'rgba(46, 139, 87, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--primary-green)' }}>
            <PlusCircle size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Receitas</p>
            <h2 style={{ margin: 0 }}>R$ {incomes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '4px solid #ef4444' }}>
          <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '1rem', borderRadius: '12px', color: '#ef4444' }}>
            <MinusCircle size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Despesas</p>
            <h2 style={{ margin: 0 }}>R$ {expenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '4px solid var(--primary-blue)', gridColumn: '1 / -1' }}>
          <div style={{ background: 'rgba(0, 74, 153, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--primary-blue)' }}>
            <Wallet size={32} />
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Saldo Líquido do Mês</p>
            <h2 style={{ margin: 0, color: balance >= 0 ? 'var(--text-main)' : '#ef4444' }}>
              R$ {balance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h2>
          </div>
        </div>
      </div>

      {isAdding && (
        <div className="card">
          <h3 style={{ marginBottom: '1rem' }}>Novo Lançamento</h3>
          <form onSubmit={handleSubmit}>
            <div className="responsive-grid">
              <div className="form-group">
                <label className="label">Tipo</label>
                <select className="input" value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })}>
                  <option value="income">Entrada (Receita)</option>
                  <option value="expense">Saída (Despesa)</option>
                </select>
              </div>
              <div className="form-group">
                <label className="label">Valor (R$)</label>
                <input
                  type="number"
                  step="0.01"
                  className="input"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="responsive-grid">
              <div className="form-group">
                <label className="label">Descrição</label>
                <input
                  className="input"
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ex: Compra de materiais"
                />
              </div>
              <div className="form-group">
                <label className="label">Data</label>
                <input
                  type="date"
                  className="input"
                  value={formData.date ? formData.date.split('T')[0] : format(new Date(), 'yyyy-MM-dd')}
                  onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value + 'T00:00:00').toISOString() })}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <button type="button" className="btn btn-outline" onClick={() => setIsAdding(false)}>Cancelar</button>
              <button type="submit" className="btn btn-primary">Salvar</button>
            </div>
          </form>
        </div>
      )}

      <div className="card table-responsive" style={{ padding: 0 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Data</th>
              <th>Descrição</th>
              <th>Tipo</th>
              <th>Valor</th>
              <th style={{ width: '80px' }}></th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t) => (
              <tr key={t.id}>
                <td data-label="Data">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
                    <Calendar size={16} />
                    {format(new Date(t.date), "dd/MM/yyyy")}
                  </div>
                </td>
                <td data-label="Descrição" style={{ fontWeight: 500 }}>{t.description}</td>
                <td data-label="Tipo">
                  {t.type === 'income' ? (
                    <span style={{ background: '#dcfce7', color: '#166534', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Entrada</span>
                  ) : (
                    <span style={{ background: '#fee2e2', color: '#991b1b', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>Saída</span>
                  )}
                </td>
                <td data-label="Valor" style={{ fontWeight: 600, color: t.type === 'income' ? 'var(--primary-green)' : '#ef4444' }}>
                  {t.type === 'income' ? '+' : '-'} R$ {Number(t.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td data-label="Excluir">
                  <button 
                      className="btn btn-outline" 
                      style={{ padding: '0.4rem', border: 'none', color: '#94a3b8' }} 
                      onClick={() => onDeleteTransaction(t.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                </td>
              </tr>
            ))}
            {filteredTransactions.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                  Nenhuma movimentação neste mês.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
