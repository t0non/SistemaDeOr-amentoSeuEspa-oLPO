import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { ClientManager } from './features/clients/ClientManager';
import { BudgetBuilder } from './features/budgets/BudgetBuilder';
import { BudgetHistory } from './features/budgets/BudgetHistory';
import { PDFTemplate } from './features/budgets/PDFTemplate';
import { FinanceManager } from './features/finance/FinanceManager';
import { LayoutDashboard, FileText, TrendingUp, Users } from 'lucide-react';
import { supabase } from './lib/supabase';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [clients, setClients] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [viewingBudget, setViewingBudget] = useState(null);
  const [activeEditBudget, setActiveEditBudget] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    const { data: clientsData } = await supabase.from('clients').select('*').order('created_at', { ascending: false });
    const { data: budgetsData } = await supabase.from('budgets').select('*, client:clients(*)').order('created_at', { ascending: false });
    const { data: transactionsData } = await supabase.from('transactions').select('*').order('date', { ascending: false });
    
    if (clientsData) setClients(clientsData);
    if (budgetsData) setBudgets(budgetsData);
    if (transactionsData) setTransactions(transactionsData);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleViewChange = (view) => {
    if (view === 'builder' && currentView !== 'builder') {
      setActiveEditBudget(null);
    }
    setCurrentView(view);
  };

  const addClient = async (client) => {
    const { data } = await supabase.from('clients').insert([{
      name: client.name,
      document: client.document,
      address: client.address,
      email: client.email
    }]).select();
    
    if (data) {
      setClients([data[0], ...clients]);
    }
  };

  const deleteClient = async (id) => {
    await supabase.from('clients').delete().eq('id', id);
    setClients(clients.filter(c => c.id !== id));
    fetchData();
  };

  const saveBudget = async (budget) => {
    const payload = {
      client_id: budget.client.id,
      date: budget.date,
      items: budget.items,
      recurring: budget.recurring,
      profissionais: budget.profissionais,
      tempoExecucao: budget.tempoExecucao,
      observacoes: budget.observacoes,
      valorSinal: budget.valorSinal,
      sinalPago: budget.sinalPago,
      total: budget.total,
      status: budget.status || 'Pendente'
    };

    if (activeEditBudget) {
      const { data, error } = await supabase.from('budgets').update(payload).eq('id', budget.id).select('*, client:clients(*)');
      if (error) console.error("Supabase Update Error:", error);
      if (data) {
        setBudgets(budgets.map(b => b.id === budget.id ? data[0] : b));
        setActiveEditBudget(null);
        setViewingBudget(data[0]);
      }
    } else {
      const { data, error } = await supabase.from('budgets').insert([payload]).select('*, client:clients(*)');
      if (error) console.error("Supabase Insert Error:", error);
      if (data) {
        setBudgets([data[0], ...budgets]);
        setViewingBudget(data[0]);
      }
    }
    setCurrentView('preview');
  };

  const updateBudgetStatus = async (id, newStatus) => {
    const { data, error } = await supabase.from('budgets').update({ status: newStatus }).eq('id', id).select('*, client:clients(*)');
    
    if (data) {
      const updatedBudget = data[0];
      setBudgets(budgets.map(b => b.id === id ? updatedBudget : b));
      
      // Se aprovado, cria entrada automática no financeiro
      if (newStatus === 'Aprovado') {
        const transactionPayload = {
          date: new Date().toISOString(),
          description: `Serviço Aprovado: ${updatedBudget.client?.name || 'Cliente'}`,
          type: 'income',
          amount: updatedBudget.total,
          budget_id: id
        };
        const { data: tData } = await supabase.from('transactions').insert([transactionPayload]).select();
        if (tData) setTransactions([tData[0], ...transactions]);
      }
    }
  };

  const deleteBudget = async (id) => {
    await supabase.from('budgets').delete().eq('id', id);
    setBudgets(budgets.filter(b => b.id !== id));
  };

  const addTransaction = async (transaction) => {
    const { data } = await supabase.from('transactions').insert([transaction]).select();
    if (data) {
      setTransactions([data[0], ...transactions]);
    }
  };

  const deleteTransaction = async (id) => {
    await supabase.from('transactions').delete().eq('id', id);
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleEditBudget = (budget) => {
    setActiveEditBudget(budget);
    setCurrentView('builder');
  };

  const handlePrintBudget = (budget) => {
    setViewingBudget(budget);
    setCurrentView('preview');
  };

  const renderView = () => {
    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Carregando dados...</div>;

    switch (currentView) {
      case 'dashboard':
        return (
          <div className="dashboard">
            <h1>Bem-vindo, Seu Espaço</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
              <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(0, 74, 153, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--primary-blue)' }}>
                  <FileText size={32} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total de Orçamentos</p>
                  <h2 style={{ margin: 0 }}>{budgets.length}</h2>
                </div>
              </div>
              <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(46, 139, 87, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--primary-green)' }}>
                  <Users size={32} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Clientes Cadastrados</p>
                  <h2 style={{ margin: 0 }}>{clients.length}</h2>
                </div>
              </div>
              <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(0, 74, 153, 0.1)', padding: '1rem', borderRadius: '12px', color: 'var(--primary-blue)' }}>
                  <TrendingUp size={32} />
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Valor em Orçamentos</p>
                  <h2 style={{ margin: 0 }}>R$ {budgets.reduce((acc, b) => acc + (Number(b.total) || 0), 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
                </div>
              </div>
            </div>

            <div className="card">
              <h3>Orçamentos Recentes</h3>
              <BudgetHistory 
                budgets={budgets.slice(0, 5)} 
                onDeleteBudget={deleteBudget} 
                onPreviewBudget={handlePrintBudget} 
                onEditBudget={handleEditBudget}
                onUpdateStatus={updateBudgetStatus}
              />
            </div>
          </div>
        );
      case 'builder':
        return <BudgetBuilder clients={clients} onSaveBudget={saveBudget} initialData={activeEditBudget} />;
      case 'clients':
        return <ClientManager clients={clients} onAddClient={addClient} onDeleteClient={deleteClient} />;
      case 'history':
        return <BudgetHistory budgets={budgets} onDeleteBudget={deleteBudget} onPreviewBudget={handlePrintBudget} onEditBudget={handleEditBudget} onUpdateStatus={updateBudgetStatus} />;
      case 'finance':
        return <FinanceManager transactions={transactions} onAddTransaction={addTransaction} onDeleteTransaction={deleteTransaction} />;
      case 'preview':
        return (
          <div id="printable-area">
            <div className="no-print responsive-header">
              <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Visualização do Orçamento</h1>
              <div style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '400px' }}>
                <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setCurrentView('history')}>Voltar</button>
                <button 
                  className="btn btn-primary" 
                  style={{ flex: 2, justifyContent: 'center' }}
                  onClick={() => {
                    const safeName = (viewingBudget.client?.name || '').replace(/[^a-z0-9]/gi, '_');
                    document.title = `Orcamento_${safeName}`; 
                    window.print();
                    setTimeout(() => document.title = 'sistemaseuespaco', 1000); // restore title
                  }}
                >
                  Gerar PDF (Imprimir)
                </button>
              </div>
            </div>
            <div className="card print-card" style={{ display: 'flex', justifyContent: 'center', padding: '2rem', background: '#e2e8f0', overflowX: 'auto' }}>
              <div style={{ boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
                <PDFTemplate budget={viewingBudget} />
              </div>
            </div>
          </div>
        );
      default:
        return <div>View não encontrada</div>;
    }
  };

  return (
    <Layout currentView={currentView} onViewChange={handleViewChange}>
      {renderView()}
    </Layout>
  );
}

export default App;

