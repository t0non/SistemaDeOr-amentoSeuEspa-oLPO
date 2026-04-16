import React from 'react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const PDFTemplate = ({ budget }) => {
  if (!budget) return null;

  const formatDate = (dateStr) => {
    return format(new Date(dateStr), "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
  };

  const colors = {
    blue: '#004a99',
    green: '#2e8b57',
    border: '#e2e8f0',
    text: '#1e293b'
  };

  return (
    <div id="pdf-content" className="pdf-container" style={{
      backgroundColor: 'white',
      fontFamily: 'Arial, sans-serif',
      color: colors.text,
      lineHeight: '1.4'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ color: colors.blue, fontSize: '28px', fontWeight: 'bold', margin: '0 0 5px 0' }}>
          ORÇAMENTO DE LIMPEZA ESPECIALIZADA
        </h1>
        <p style={{ color: colors.green, fontSize: '18px', fontWeight: '600', margin: '0 0 15px 0' }}>
          MANUTENÇÃO TÉCNICA E RECORRENTE
        </p>
        <div style={{ height: '3px', backgroundColor: colors.blue, width: '100%' }}></div>
      </div>

      {/* Date */}
      <div style={{ textAlign: 'right', marginBottom: '30px', fontSize: '14px' }}>
        <strong>Data:</strong> {formatDate(budget.date)}
      </div>

      {/* Two Columns Info */}
      <div className="pdf-flex-row">
        <div className="pdf-col" style={{ borderLeft: `3px solid ${colors.blue}`, paddingLeft: '15px' }}>
          <h3 style={{ color: colors.blue, fontSize: '14px', marginBottom: '10px', textTransform: 'uppercase' }}>Empresa Contratada</h3>
          <p style={{ fontSize: '14px', margin: '0' }}><strong>Seu Espaço Limpeza Pós-Obra</strong></p>
          <p style={{ fontSize: '14px', margin: '3px 0' }}>Valdirene dos Reis Santos</p>
          <p style={{ fontSize: '14px', margin: '3px 0' }}>CNPJ: 62.495.769/0001-85</p>
        </div>
        <div className="pdf-col" style={{ borderLeft: `3px solid ${colors.blue}`, paddingLeft: '15px' }}>
          <h3 style={{ color: colors.blue, fontSize: '14px', marginBottom: '10px', textTransform: 'uppercase' }}>Preparado Para</h3>
          <p style={{ fontSize: '14px', margin: '0' }}><strong>{budget.client?.name}</strong></p>
          <p style={{ fontSize: '14px', margin: '3px 0' }}>{budget.client?.document}</p>
          <p style={{ fontSize: '14px', margin: '3px 0', maxWidth: '300px' }}>{budget.client?.address}</p>
        </div>
      </div>

      <div className="pdf-flex-row" style={{ marginBottom: '20px', borderTop: `1px solid ${colors.border}`, paddingTop: '15px' }}>
        {budget.profissionais && (
          <div className="pdf-col">
            <p style={{ fontSize: '13px', margin: 0, color: colors.blue }}><strong>EQUIPE:</strong></p>
            <p style={{ fontSize: '14px', margin: 0 }}>{budget.profissionais}</p>
          </div>
        )}
        {budget.tempoExecucao && (
          <div className="pdf-col">
            <p style={{ fontSize: '13px', margin: 0, color: colors.blue }}><strong>PRAZO DE EXECUÇÃO:</strong></p>
            <p style={{ fontSize: '14px', margin: 0 }}>{budget.tempoExecucao}</p>
          </div>
        )}
      </div>

      <p style={{ fontSize: '15px', marginBottom: '20px' }}>Prezada(o) <strong>{budget.client?.name}</strong>,</p>
      <p style={{ fontSize: '15px', marginBottom: '30px' }}>
        Apresentamos a proposta para os serviços de limpeza conforme solicitado:
      </p>

      {/* Itens do Serviço */}
      <div style={{ marginBottom: '30px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '10px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f9fafb' }}>
              <th style={{ textAlign: 'left', padding: '8px', borderBottom: `2px solid ${colors.border}`, fontSize: '12px', color: '#6b7280' }}>DESCRIÇÃO DO SERVIÇO</th>
              <th style={{ textAlign: 'right', padding: '8px', borderBottom: `2px solid ${colors.border}`, fontSize: '12px', color: '#6b7280' }}>VALOR (R$)</th>
            </tr>
          </thead>
          <tbody>
            {(budget.items || (budget.etapas ? budget.etapas.flatMap(e => e.items) : [])).map((item, idx) => (
              <tr key={idx}>
                <td style={{ padding: '8px', borderBottom: `1px solid ${colors.border}`, fontSize: '14px' }}>{item.description}</td>
                <td style={{ padding: '8px', borderBottom: `1px solid ${colors.border}`, textAlign: 'right', fontSize: '14px' }}>
                  {parseFloat(item.value || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Recorrentes */}
      {budget.recurring?.some(r => r.value) && (
        <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f0fff4', borderRadius: '8px', border: `1px solid #c6f6d5` }}>
          <h3 style={{ fontSize: '16px', color: colors.green, marginBottom: '15px' }}>Serviços Recorrentes (Manutenção de Vidros)</h3>
          {budget.recurring.map((rec, idx) => rec.value && (
            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span>{rec.label}:</span>
              <span style={{ fontWeight: 'bold' }}>{rec.value.includes('R$') ? rec.value : `R$ ${rec.value}`}</span>
            </div>
          ))}
        </div>
      )}

      {/* Total Final / Quebra Financeira */}
      <div style={{ marginTop: '50px', borderTop: `2px solid ${colors.blue}`, paddingTop: '20px', textAlign: 'right' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <h2 style={{ margin: 0, fontSize: '24px', color: colors.blue }}>
            Valor Total do Serviço: R$ {budget.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </h2>
          
          {budget.valorSinal > 0 && (
            <div style={{ marginTop: '10px' }}>
              <p style={{ margin: '5px 0', fontSize: '15px', color: colors.green, fontWeight: 'bold' }}>
                Sinal {budget.sinalPago ? '(JÁ PAGO)' : 'para Aprovação (A PAGAR)'}: R$ {budget.valorSinal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <p style={{ margin: '5px 0', fontSize: '15px', color: '#666', fontWeight: 'bold' }}>
                Saldo Restante (Após Entrega): R$ {(budget.total - budget.valorSinal).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
            </div>
          )}
        </div>
      </div>
      {/* Observações */}
      {budget.observacoes && (
        <div style={{ marginTop: '30px', borderTop: `1px solid ${colors.border}`, paddingTop: '15px' }}>
          <h3 style={{ fontSize: '14px', color: colors.blue, marginBottom: '8px', textTransform: 'uppercase' }}>Observações e Condições</h3>
          <p style={{ fontSize: '13px', whiteSpace: 'pre-wrap', color: '#4b5563' }}>
            {budget.observacoes}
          </p>
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: '60px', textAlign: 'center', fontSize: '12px', color: '#9ca3af' }}>
        <p>Este orçamento tem validade de 10 dias a partir da data de emissão.</p>
        <p>Seu Espaço Limpeza - Especialista em Pós-Obra e Manutenção Técnica</p>
      </div>
    </div>
  );
};
