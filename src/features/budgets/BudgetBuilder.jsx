import React, { useState, useEffect } from 'react';
import { Plus, Trash2, FileText, ChevronDown, ChevronUp, Save, Download } from 'lucide-react';

export const BudgetBuilder = ({ clients, onSaveBudget, initialData }) => {
  const [selectedClient, setSelectedClient] = useState('');
  const [items, setItems] = useState([{ id: Date.now(), description: '', value: '' }]);
  const [recurring, setRecurring] = useState([
    { id: 1, label: 'Limpeza Mensal (1x ao mês)', value: '' },
    { id: 2, label: 'Limpeza Quinzenal (2x ao mês)', value: '' }
  ]);
  const [profissionais, setProfissionais] = useState('');
  const [tempoExecucao, setTempoExecucao] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [valorSinal, setValorSinal] = useState('');
  const [sinalPago, setSinalPago] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (initialData) {
      setSelectedClient(initialData.client?.id?.toString() || '');
      setItems(initialData.items && initialData.items.length > 0 ? initialData.items : [{ id: Date.now(), description: '', value: '' }]);
      if (initialData.recurring && initialData.recurring.length > 0) {
        setRecurring(initialData.recurring);
      }
      setProfissionais(initialData.profissionais || '');
      setTempoExecucao(initialData.tempoExecucao || '');
      setObservacoes(initialData.observacoes || '');
      setValorSinal(initialData.valorSinal?.toString() || '');
      setSinalPago(initialData.sinalPago || false);
    }
  }, [initialData]);

  const addItem = () => {
    setItems([...items, { id: Date.now(), description: '', value: '' }]);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (id, field, value) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const totalBudget = items.reduce((acc, item) => acc + (parseFloat(item.value) || 0), 0);

  const handleSave = () => {
    if (!selectedClient) {
      setSaveError('Por favor, selecione um cliente na seção "Informações Básicas" antes de salvar.');
      return;
    }
    setSaveError('');
    const client = clients.find(c => c.id === selectedClient);
    const budget = {
      id: initialData ? initialData.id : null,
      date: initialData ? initialData.date : new Date().toISOString(),
      client,
      items,
      recurring,
      profissionais,
      tempoExecucao,
      observacoes,
      valorSinal: parseFloat(valorSinal) || 0,
      sinalPago,
      total: totalBudget
    };
    onSaveBudget(budget);
  };

  return (
    <div style={{ paddingBottom: '5rem' }}>
      <div className="responsive-header">
        <h1>{initialData ? 'Editar Orçamento' : 'Novo Orçamento'}</h1>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
            <button className="btn btn-success" onClick={handleSave}>
              <Save size={20} />
              {initialData ? 'Salvar Alterações' : 'Salvar no Histórico'}
            </button>
            {saveError && <span style={{ color: '#ef4444', fontSize: '0.875rem', fontWeight: 500 }}>{saveError}</span>}
          </div>
      </div>

      <div className="card">
        <h3>Informações Básicas</h3>
        <div className="form-group">
          <label className="label">Selecionar Cliente</label>
          <select 
            className="input" 
            value={selectedClient} 
            onChange={(e) => setSelectedClient(e.target.value)}
            required
          >
            <option value="">-- Selecione um cliente --</option>
            {clients.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        
        <div className="responsive-grid">
          <div className="form-group">
            <label className="label">Quantidade de Profissionais</label>
            <input 
              className="input" 
              placeholder="Ex: 03 Profissionais" 
              value={profissionais}
              onChange={(e) => setProfissionais(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="label">Tempo de Execução</label>
            <input 
              className="input" 
              placeholder="Ex: 02 dias úteis" 
              value={tempoExecucao}
              onChange={(e) => setTempoExecucao(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3>Itens do Orçamento</h3>
        </div>
        
        {items.map((item, index) => (
          <div key={item.id || index} style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem' }}>
            <input
              className="input"
              style={{ flex: 3 }}
              placeholder="Descrição do serviço"
              value={item.description}
              onChange={(e) => updateItem(item.id, 'description', e.target.value)}
            />
            <input
              className="input"
              style={{ flex: 1 }}
              type="number"
              placeholder="R$ 0,00"
              value={item.value}
              onChange={(e) => updateItem(item.id, 'value', e.target.value)}
            />
            <button type="button" className="btn btn-outline" style={{ padding: '0.5rem', color: '#ef4444' }} onClick={() => removeItem(index)}>
              <Trash2 size={20} />
            </button>
          </div>
        ))}
        
        <button className="btn btn-outline" style={{ width: '100%', marginTop: '1rem', justifyContent: 'center' }} onClick={addItem}>
          <Plus size={20} /> Adicionar Item de Serviço
        </button>
      </div>

      <div className="card">
        <h3 style={{ color: 'var(--primary-green)' }}>Serviços Recorrentes (Manutenção)</h3>
        {recurring.map((rec, idx) => (
          <div key={rec.id} className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <label className="label" style={{ flex: 1, marginBottom: 0 }}>{rec.label}</label>
            <input
              className="input"
              style={{ width: '200px' }}
              placeholder="R$ Valor a confirmar"
              value={rec.value}
              onChange={(e) => {
                const newRec = [...recurring];
                newRec[idx].value = e.target.value;
                setRecurring(newRec);
              }}
            />
          </div>
        ))}
      </div>

      <div className="card">
        <h3>Observações do Orçamento</h3>
        <textarea
          className="input"
          style={{ minHeight: '120px', resize: 'vertical' }}
          placeholder="Condições de pagamento, validade, observações extras..."
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
        />
      </div>

      <div className="card" style={{ background: '#f8fafc', border: '1px solid var(--border-light)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <label className="label" style={{ marginBottom: 0, minWidth: '150px' }}>Valor de Sinal (R$)</label>
          <input
            type="number"
            className="input"
            style={{ maxWidth: '200px' }}
            placeholder="0,00"
            value={valorSinal}
            onChange={(e) => setValorSinal(e.target.value)}
          />
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginLeft: '1rem' }}>
            <input 
              type="checkbox" 
              checked={sinalPago} 
              onChange={(e) => setSinalPago(e.target.checked)} 
              style={{ width: '18px', height: '18px' }}
            />
            <span style={{ fontWeight: 500 }}>Sinal já foi pago?</span>
          </label>
        </div>
      </div>

      <div className="card" style={{ background: 'var(--secondary-blue)', color: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span>Total Bruto:</span>
          <span style={{ fontWeight: 600 }}>R$ {totalBudget.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
        </div>
        {valorSinal > 0 && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', opacity: 0.8 }}>
              <span>Sinal ({sinalPago ? 'Já Pago' : 'A Pagar'}):</span>
              <span>- R$ {parseFloat(valorSinal).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '0.5rem' }}>
              <h2 style={{ color: 'white', margin: 0 }}>Saldo a Pagar</h2>
              <h2 style={{ color: 'white', margin: 0 }}>
                R$ {(totalBudget - parseFloat(valorSinal)).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </h2>
            </div>
          </>
        )}
        {!(valorSinal > 0) && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ color: 'white', margin: 0 }}>Total Geral</h2>
            <h2 style={{ color: 'white', margin: 0 }}>
              R$ {totalBudget.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};
