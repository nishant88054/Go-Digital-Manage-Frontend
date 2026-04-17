import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const downloadInvoicePDF = (invoice) => {
  try {
    // Create PDF document
    const doc = new jsPDF();
    
    // Page dimensions
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    
    // Company Header Background
    doc.setFillColor(75, 85, 175);
    doc.rect(0, 0, pageWidth, 40, 'F');
    
    // Company Information
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('YOUR COMPANY NAME', 20, 18);
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('123 Business Street, City, State 12345', 20, 25);
    doc.text('Phone: (555) 123-4567 | Email: info@company.com', 20, 30);
    
    // Invoice Title
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('INVOICE', pageWidth - 60, 25);
    
    // Reset text color for rest of document
    doc.setTextColor(0, 0, 0);
    
    // Invoice Information Section
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    
    // Left side - Bill To
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(75, 85, 175);
    doc.text('BILL TO:', 20, 58);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text(invoice.customerName || 'N/A', 20, 68);
    
    // Handle long addresses
    const address = invoice.billingAddress || 'No address provided';
    if (address.length > 40) {
      const words = address.split(' ');
      let line1 = '';
      let line2 = '';
      
      for (let word of words) {
        if (line1.length + word.length + 1 <= 40) {
          line1 += (line1 ? ' ' : '') + word;
        } else {
          line2 += (line2 ? ' ' : '') + word;
        }
      }
      
      doc.text(line1, 20, 76);
      if (line2) doc.text(line2, 20, 84);
    } else {
      doc.text(address, 20, 76);
    }
    
    // Right side - Invoice Details (properly positioned)
    const rightX = 120;
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.rect(rightX, 50, 70, 40);
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Invoice Number:', rightX + 3, 58);
    doc.text('Invoice Date:', rightX + 3, 66);
    doc.text('Due Date:', rightX + 3, 74);
    doc.text('Order Number:', rightX + 3, 82);
    
    doc.setFont('helvetica', 'normal');
    doc.text(invoice.invoiceId || 'N/A', rightX + 35, 58);
    doc.text(new Date(invoice.invoiceDate).toLocaleDateString() || 'N/A', rightX + 35, 66);
    doc.text(new Date(invoice.dueDate).toLocaleDateString() || 'N/A', rightX + 35, 74);
    doc.text(invoice.orderNo || 'N/A', rightX + 35, 82);
    
    // Payment Terms
    doc.text('Payment Terms: ' + (invoice.paymentTerms || 'N/A'), 20, 95);
    
    // Items Table
    const tableData = (invoice.items || []).map(item => [
      item.productName || 'Item',
      (item.quantity || 0).toString(),
      'Rs. ' + (item.rate || 0).toFixed(2),
      'Rs. ' + (item.amount || 0).toFixed(2)
    ]);

    autoTable(doc, {
      head: [['DESCRIPTION', 'QTY', 'RATE', 'AMOUNT']],
      body: tableData,
      startY: 105,
      theme: 'striped',
      styles: {
        fontSize: 9,
        cellPadding: 4,
        lineColor: [200, 200, 200],
        lineWidth: 0.1,
      },
      headStyles: {
        fillColor: [75, 85, 175],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 10,
      },
      alternateRowStyles: {
        fillColor: [248, 249, 250],
      },
      columnStyles: {
        0: { cellWidth: 90, halign: 'left' },
        1: { cellWidth: 25, halign: 'center' },
        2: { cellWidth: 35, halign: 'right' },
        3: { cellWidth: 35, halign: 'right' },
      },
      margin: { left: 20, right: 20 },
    });

    // Calculate totals position
    const finalY = doc.lastAutoTable.finalY + 15;
    
    // Totals Section (right-aligned)
    const totalsStartX = 130;
    const totalsWidth = 50;
    
    // Totals background
    doc.setFillColor(248, 249, 250);
    doc.rect(totalsStartX, finalY - 5, totalsWidth, 40, 'F');
    
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.3);
    doc.rect(totalsStartX, finalY - 5, totalsWidth, 40);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    
    let yPos = finalY + 3;
    
    // Subtotal
    doc.text('Subtotal:', totalsStartX + 3, yPos);
    doc.text('Rs. ' + (invoice.subTotal || 0).toFixed(2), totalsStartX + totalsWidth - 3, yPos, { align: 'right' });
    yPos += 8;
    
    // Tax (only show if > 0)
    if ((invoice.taxAmount || 0) > 0) {
      doc.text('Tax:', totalsStartX + 3, yPos);
      doc.text('Rs. ' + (invoice.taxAmount || 0).toFixed(2), totalsStartX + totalsWidth - 3, yPos, { align: 'right' });
      yPos += 8;
    }
    
    // Total line separator
    doc.setDrawColor(75, 85, 175);
    doc.setLineWidth(0.5);
    doc.line(totalsStartX + 3, yPos, totalsStartX + totalsWidth - 3, yPos);
    yPos += 8;
    
    // Grand Total
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(75, 85, 175);
    doc.text('TOTAL:', totalsStartX + 3, yPos);
    doc.text('Rs. ' + (invoice.grandTotal || 0).toFixed(2), totalsStartX + totalsWidth - 3, yPos, { align: 'right' });
    yPos += 8;
    
    // Amount Paid
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text('Amount Paid:', totalsStartX + 3, yPos);
    doc.text('Rs. ' + (invoice.amountPaid || 0).toFixed(2), totalsStartX + totalsWidth - 3, yPos, { align: 'right' });
    yPos += 8;
    
    // Amount Due (only show if there's a balance)
    const amountDue = (invoice.grandTotal || 0) - (invoice.amountPaid || 0);
    if (amountDue > 0.01) { // Only show if amount due is more than 1 cent
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(220, 53, 69);
      doc.text('Amount Due:', totalsStartX + 3, yPos);
      doc.text('Rs. ' + amountDue.toFixed(2), totalsStartX + totalsWidth - 3, yPos, { align: 'right' });
    }
    
    // Payment Status Badge
    if (invoice.status === 'Paid' || amountDue <= 0.01) {
      doc.setFillColor(40, 167, 69);
      doc.rect(20, finalY + 5, 25, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text('PAID', 32.5, finalY + 10, { align: 'center' });
    } else if (invoice.status === 'Unpaid') {
      doc.setFillColor(220, 53, 69);
      doc.rect(20, finalY + 5, 25, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text('UNPAID', 32.5, finalY + 10, { align: 'center' });
    }
    
    // Footer
    const footerY = pageHeight - 30;
    
    // Only add footer if there's enough space
    if (footerY > finalY + 50) {
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      doc.line(20, footerY, pageWidth - 20, footerY);
      
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text('Thank you for your business!', 20, footerY + 8);
      doc.text('Generated on ' + new Date().toLocaleDateString(), pageWidth - 20, footerY + 8, { align: 'right' });
      
      // Terms and Conditions
      doc.setFontSize(7);
      doc.text('Terms & Conditions: Payment is due within the specified terms. Late payments may incur additional charges.', 20, footerY + 16);
    }

    // Download the PDF
    doc.save('Invoice_' + invoice.invoiceId + '.pdf');
    
  } catch (error) {
    console.error('PDF generation failed:', error);
    alert('Failed to generate PDF: ' + error.message);
  }
};
