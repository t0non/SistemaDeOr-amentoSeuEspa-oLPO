import React from 'react';
import { LayoutDashboard, Users, FilePlus, History, LogOut, Wallet } from 'lucide-react';

const Sidebar = ({ currentView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Painel', icon: LayoutDashboard },
    { id: 'builder', label: 'Novo Orçamento', icon: FilePlus },
    { id: 'clients', label: 'Clientes', icon: Users },
    { id: 'history', label: 'Histórico', icon: History },
    { id: 'finance', label: 'Financeiro', icon: Wallet },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 style={{ color: 'white', fontSize: '1.25rem' }}>Seu Espaço</h2>
        <p style={{ fontSize: '0.75rem', opacity: 0.7 }}>Gestão de Orçamentos</p>
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
        {menuItems.map((item) => (
          <a
            key={item.id}
            href="#"
            className={`nav-link ${currentView === item.id ? 'active' : ''}`}
            onClick={(e) => { e.preventDefault(); onViewChange(item.id); }}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      
      <div style={{ marginTop: 'auto' }}>
        <a href="#" className="nav-link" style={{ opacity: 0.5 }}>
          <LogOut size={20} />
          <span>Sair</span>
        </a>
      </div>
    </div>
  );
};

export const Layout = ({ children, currentView, onViewChange }) => {
  return (
    <div className="app-container">
      <Sidebar currentView={currentView} onViewChange={onViewChange} />
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};
