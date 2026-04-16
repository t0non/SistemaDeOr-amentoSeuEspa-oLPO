export const generateHTML = (budget) => {
  const content = document.getElementById('pdf-content').innerHTML;
  
  if (!content) {
    alert("Conteúdo não encontrado para gerar o orçamento.");
    return;
  }

  const safeClientName = (budget.client?.name || 'Cliente').replace(/[^a-z0-9]/gi, '_').substring(0, 20);
  const fileName = `Orcamento_${safeClientName}.html`;

  const htmlContent = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Orçamento - Seu Espaço</title>
    <style>
        body { font-family: Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 40px; }
        .page { background: white; width: 800px; margin: 0 auto; padding: 50px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
        h1 { color: #004a99; font-size: 28px; margin: 0 0 5px 0; }
        .subtitle { color: #2e8b57; font-size: 18px; font-weight: bold; margin-bottom: 15px; }
        .divider { height: 3px; background-color: #004a99; margin-bottom: 30px; }
        .date { text-align: right; margin-bottom: 30px; font-size: 14px; }
        .info-grid { display: flex; gap: 40px; margin-bottom: 40px; }
        .info-col { flex: 1; border-left: 3px solid #004a99; padding-left: 15px; }
        .info-col h3 { color: #004a99; font-size: 12px; margin-bottom: 8px; text-transform: uppercase; }
        .info-col p { margin: 3px 0; font-size: 14px; }
        .detail-row { display: flex; gap: 40px; margin-bottom: 20px; border-top: 1px solid #e2e8f0; paddingTop: 15px; padding-top: 15px;}
        .detail-item { flex: 1; }
        .detail-item strong { color: #004a99; font-size: 12px; display: block; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
        th { background-color: #f9fafb; text-align: left; padding: 8px; border-bottom: 2px solid #e2e8f0; font-size: 12px; color: #6b7280; }
        td { padding: 8px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
        .total-row td { border: none; font-weight: bold; padding-top: 15px; }
        .recorrente-box { background-color: #f0fff4; border: 1px solid #c6f6d5; padding: 20px; border-radius: 8px; margin-top: 40px; }
        .recorrente-box h3 { color: #2e8b57; margin-top: 0; }
        .final-total { text-align: right; margin-top: 50px; border-top: 2px solid #004a99; padding-top: 20px; }
        .final-total h2 { color: #004a99; }
        @media print {
            body { background: white; padding: 0; }
            .page { box-shadow: none; border: none; width: 100%; padding: 0; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>
    <div class="page">
        ${content}
    </div>
    <div class="no-print" style="text-align: center; margin-top: 30px;">
        <button onclick="window.print()" style="padding: 10px 20px; background: #004a99; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">
            Imprimir ou Salvar como PDF
        </button>
    </div>
</body>
</html>
`;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
