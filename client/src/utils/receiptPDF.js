import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const downloadReceiptPDF = (receipt) => {
  try {
    // Create PDF document
    const doc = new jsPDF();
    
    // Page dimensions
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    
    // Company Header Background
    doc.setFillColor(34, 197, 94); // Green color for GRN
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
    
    // GRN Title
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('GOODS RECEIPT NOTE', pageWidth - 100, 18);
    doc.setFontSize(16);
    doc.text('(GRN)', pageWidth - 40, 28);
    
    // Reset text color for rest of document
    doc.setTextColor(0, 0, 0);
    
    // Receipt Information Section
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    
    // Left side - Supplier Details
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(34, 197, 94);
    doc.text('SUPPLIER:', 20, 58);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    doc.text(receipt.supplierName || 'N/A', 20, 68);
    doc.text('Supplier Bill No: ' + (receipt.supplierBillNo || 'N/A'), 20, 76);
    
    // Right side - GRN Details (properly positioned)
    const rightX = 120;
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.rect(rightX, 50, 70, 50);
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('GRN Number:', rightX + 3, 58);
    doc.text('Receipt Date:', rightX + 3, 66);
    doc.text('Purchase Order:', rightX + 3, 74);
    doc.text('Warehouse:', rightX + 3, 82);
    doc.text('Status:', rightX + 3, 90);
    doc.text('Verified By:', rightX + 3, 98);
    
    doc.setFont('helvetica', 'normal');
    doc.text(receipt.grnId || 'N/A', rightX + 35, 58);
    doc.text(new Date(receipt.receiptDate).toLocaleDateString() || 'N/A', rightX + 35, 66);
    doc.text(receipt.purchaseOrderId?.poId || receipt.purchaseOrderId || 'N/A', rightX + 35, 74);
    
    // Fix warehouse name display
    const warehouseName = receipt.warehouseId?.WarehouseName || 
                         receipt.warehouseName || 
                         (typeof receipt.warehouseId === 'string' ? 'Warehouse' : 'N/A');
    doc.text(warehouseName, rightX + 35, 82);
    
    doc.text(receipt.status || 'N/A', rightX + 35, 90);
    doc.text(receipt.verifiedBy || 'N/A', rightX + 35, 98);
    
    // Items Table - FIXED
    const tableData = (receipt.items || []).map((item, index) => {
      // Better product name extraction
      const productName = item.productName || 
                         item.productId?.ProductName || 
                         item.productId?.productName || 
                         item.product?.ProductName ||
                         item.product?.productName ||
                         'Unknown Product';
      
      // Better SKU extraction  
      const productSKU = item.productId?.SKU || 
                        item.productId?.sku ||
                        item.product?.SKU ||
                        item.product?.sku ||
                        item.sku ||
                        'N/A';
      
      return [
        (index + 1).toString(),
        productName,
        productSKU,
        (item.receivedQty || 0).toString()
      ];
    });

    autoTable(doc, {
      head: [['#', 'PRODUCT NAME', 'SKU', 'RECEIVED QTY']], // Changed header
      body: tableData,
      startY: 115,
      theme: 'striped',
      styles: {
        fontSize: 9,
        cellPadding: 4,
        lineColor: [200, 200, 200],
        lineWidth: 0.1,
      },
      headStyles: {
        fillColor: [34, 197, 94],
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 10,
      },
      alternateRowStyles: {
        fillColor: [248, 249, 250],
      },
      columnStyles: {
        0: { cellWidth: 15, halign: 'center' },
        1: { cellWidth: 80, halign: 'left' },
        2: { cellWidth: 50, halign: 'left' }, // SKU column
        3: { cellWidth: 25, halign: 'center' },
      },
      margin: { left: 20, right: 20 },
    });

    // Calculate summary position
    const finalY = doc.lastAutoTable.finalY + 15;
    
    // Summary Section (right-aligned)
    const summaryStartX = 130;
    const summaryWidth = 50;
    
    // Summary background
    doc.setFillColor(248, 249, 250);
    doc.rect(summaryStartX, finalY - 5, summaryWidth, 30, 'F');
    
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.3);
    doc.rect(summaryStartX, finalY - 5, summaryWidth, 30);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    
    let yPos = finalY + 3;
    
    // Total Items
    doc.text('Total Items:', summaryStartX + 3, yPos);
    doc.text((receipt.items?.length || 0).toString(), summaryStartX + summaryWidth - 3, yPos, { align: 'right' });
    yPos += 8;
    
    // Total Quantity
    const totalQty = receipt.items?.reduce((sum, item) => sum + (item.receivedQty || 0), 0) || 0;
    doc.text('Total Quantity:', summaryStartX + 3, yPos);
    doc.text(totalQty.toString(), summaryStartX + summaryWidth - 3, yPos, { align: 'right' });
    yPos += 8;
    
    // Status Badge
    if (receipt.status === 'Verified') {
      doc.setFillColor(34, 197, 94);
      doc.rect(20, finalY + 5, 25, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text('VERIFIED', 32.5, finalY + 10, { align: 'center' });
    } else if (receipt.status === 'Pending') {
      doc.setFillColor(234, 179, 8);
      doc.rect(20, finalY + 5, 25, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.text('PENDING', 32.5, finalY + 10, { align: 'center' });
    }
    
    // Footer
    const footerY = pageHeight - 40;
    
    // Only add footer if there's enough space
    if (footerY > finalY + 50) {
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.3);
      doc.line(20, footerY, pageWidth - 20, footerY);
      
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text('Goods received and verified as per the above details.', 20, footerY + 8);
      doc.text('Generated on ' + new Date().toLocaleDateString(), pageWidth - 20, footerY + 8, { align: 'right' });
      
      // Signature section
      doc.setFontSize(9);
      doc.setTextColor(0, 0, 0);
      doc.text('Received By: ________________________', 20, footerY + 20);
      doc.text('Date: ________________', 20, footerY + 30);
      
      doc.text('Verified By: ________________________', 120, footerY + 20);
      doc.text('Date: ________________', 120, footerY + 30);
    }

    // Download the PDF
    doc.save('GRN_' + receipt.grnId + '.pdf');
    
  } catch (error) {
    console.error('PDF generation failed:', error);
    alert('Failed to generate PDF: ' + error.message);
  }
};
