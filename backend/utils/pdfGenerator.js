import fs from "fs";
import PDFDocument from "pdfkit";

export const generateInvoicePDF = (invoiceData, outputPath) => {
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(outputPath));

  doc.fontSize(20).text("Browse Hotel", { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(`Invoice ID: ${invoiceData.id}`);
  doc.text(`Customer: ${invoiceData.customer}`);
  doc.text(`Date: ${new Date(invoiceData.date).toLocaleDateString()}`);
  doc.moveDown();

  doc.text("Booking Details:");
  invoiceData.rooms.forEach(room => {
    doc.text(`• ${room.name} (${room.nights} nights) - ₹${room.price}`);
  });
  doc.moveDown();

  doc.fontSize(14).text(`Total: ₹${invoiceData.total}`, { align: "right" });
  doc.moveDown(2);
  doc.text("Thank you for booking with Browse Hotel!", { align: "center" });

  doc.end();
  console.log(`✅ Invoice PDF generated: ${outputPath}`);
};
