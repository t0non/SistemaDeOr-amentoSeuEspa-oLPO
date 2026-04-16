import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const generatePDF = async (budget) => {
  const input = document.getElementById('pdf-content');
  if (!input) {
    console.error('PDF content element not found');
    return;
  }
  
  // Temporarily show the element to capture it
  // We use a high z-index and absolute positioning to avoid disrupting the UI
  const originalStyle = {
    display: input.style.display,
    position: input.style.position,
    left: input.style.left,
    top: input.style.top,
    visibility: input.style.visibility
  };

  input.style.visibility = 'visible';
  input.style.display = 'block';

  try {
    // Wait for the Template to render with the new budget state
    await new Promise(resolve => setTimeout(resolve, 500));

    const canvas = await html2canvas(input, {
      scale: 2,
      useCORS: true,
      logging: true,
      backgroundColor: '#ffffff',
      windowWidth: 794, // Ensure capture width matches template
    });
    
    const imgData = canvas.toDataURL('image/jpeg', 1.0);
    
    if (imgData === 'data:,') {
      throw new Error('Canvas is empty. Capture failed.');
    }

    // A4 dimensions in mm: 210 x 297
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    
    const imgProps = pdf.getImageProperties(imgData);
    const canvasPdfWidth = pdfWidth;
    const canvasPdfHeight = (imgProps.height * canvasPdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'JPEG', 0, 0, canvasPdfWidth, canvasPdfHeight);
    
    // Simplified filename to avoid encoding issues in download history
    const safeClientName = (budget.client?.name || 'Cliente').replace(/[^a-z0-9]/gi, '_').substring(0, 20);
    const fileName = `Orcamento_${safeClientName}_${new Date().getDate()}_${new Date().getMonth() + 1}.pdf`;
    
    // Explicitly set the document title in metadata
    pdf.setProperties({
      title: 'Orçamento Seu Espaço',
      subject: 'Orçamento de Limpeza Especializada',
      author: 'Seu Espaço Limpeza'
    });
    
    // Use a more robust download method via Blob and link to ensure filename is respected
    const blob = pdf.output('blob');
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Erro ao gerar PDF: ' + error.message);
  } finally {
    // Restore original style
    input.style.display = originalStyle.display;
    input.style.position = originalStyle.position;
    input.style.left = originalStyle.left;
    input.style.top = originalStyle.top;
    input.style.visibility = originalStyle.visibility;
    input.style.zIndex = '';
  }
};
