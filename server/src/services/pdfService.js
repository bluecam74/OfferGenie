const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

async function generateRpaPdf(offerData) {
  const templatePath = path.join(__dirname, '../../../assets/rpa_template.pdf');
  const existingPdfBytes = fs.readFileSync(templatePath);

  const pdfDoc = await PDFDocument.load(existingPdfBytes);
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pages = pdfDoc.getPages();
  const firstPage = pages[0];

  // Draw text safely — skips null/undefined/empty values
  const drawText = (page, text, x, y, size = 9) => {
    if (text === null || text === undefined || text === '') return;
    page.drawText(String(text), { x, y, size, font, color: rgb(0, 0.08, 0.42) });
  };

  // Draw a checkbox mark at given position
  const drawCheck = (page, x, y, size = 7) => {
    page.drawText('X', { x, y, size, font, color: rgb(0, 0, 0) });
  };

  // Format currency
  const currency = (val) => (val ? `$${Number(val).toLocaleString()}` : '');

  // Today's date — MM/DD/YYYY
  const now = new Date();
  const dateStr = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`;

  // Full address string for page headers
  const fullAddress = [offerData.propertyAddress, offerData.city, offerData.zipCode]
    .filter(Boolean)
    .join(', ');

  // ---------------------------------------------------------------
  // All pages — stamp "Property Address / Date" header at top
  // Pages 2–16 have a printed "Property Address: ___ Date: ___" row
  // at the very top; page 1 has it too but in a distinct position.
  // Coordinates: address text begins after the printed label (~x=130),
  // date text begins after the printed "Date:" label (~x=490), y≈772.
  // Page 1's Date Prepared is handled separately below.
  // ---------------------------------------------------------------
  pages.forEach((page, i) => {
    if (i === 0) return; // page 1 header handled explicitly below
    drawText(page, fullAddress, 130, 762);
    drawText(page, dateStr,     500, 762);
  });

  // ---------------------------------------------------------------
  // Page 1 — Calibrated coordinates (612 × 792 pt, y=0 at bottom)
  // ---------------------------------------------------------------

  // Date Prepared
  drawText(firstPage, dateStr, 100, 685);

  // Section 1A/1B — Parties & Property
  drawText(firstPage, offerData.buyerName || '',       200, 665);
  drawText(firstPage, offerData.propertyAddress || '', 225, 652);
  drawText(firstPage, offerData.city || '',            118, 640);
  drawText(firstPage, offerData.county || '',          265, 640);
  drawText(firstPage, offerData.zipCode || '',         475, 640);

  // Section 3 — Terms table
  // Row A — Purchase Price
  drawText(firstPage, currency(offerData.purchasePrice), 275, 376);

  // Row B — Close of Escrow (number only)
  drawText(firstPage, offerData.closeOfEscrowDays ? String(offerData.closeOfEscrowDays) : '', 275, 363);

  // Row D(1) — Initial Deposit
  drawText(firstPage, currency(offerData.depositAmount), 275, 308);

  // Loan Amount
  drawText(firstPage, currency(offerData.loanAmount), 275, 236);

  // Finance type checkboxes — values match wizard dropdown options exactly
  const ft = (offerData.financeType || '').toLowerCase().trim();
  if (ft === 'fha') {
    drawCheck(firstPage, 448, 224);
  } else if (ft === 'va') {
    drawCheck(firstPage, 475, 224);
  } else if (ft === 'seller financing') {
    drawCheck(firstPage, 447, 203);
  } else if (ft === 'other') {
    drawCheck(firstPage, 447, 194);
    drawText(firstPage, offerData.financeTypeOther || '', 455, 185, 8);
  }
  // Conventional: implied default — no checkbox mark needed

  // ---------------------------------------------------------------
  // Page 2 — Contingencies
  // (coordinates not yet calibrated — placeholders)
  // ---------------------------------------------------------------
  if (pages.length > 1) {
    const page2 = pages[1];
    drawText(page2, String(offerData.inspectionDays || ''),           293, 469);
    drawText(page2, String(offerData.loanContingencyDays || ''),      293, 525);
    drawText(page2, String(offerData.appraisalContingencyDays || ''), 293, 511);
    drawText(page2, String(offerData.sellerDisclosureDays || ''),     293, 421);
    drawText(page2, String(offerData.titleReviewDays || ''),          293, 398);
  }

  // ---------------------------------------------------------------
  // Last page — Agent & Broker info
  // (coordinates not yet calibrated — placeholders)
  // ---------------------------------------------------------------
  if (pages.length > 2) {
    const lastPage = pages[pages.length - 1];
    drawText(lastPage, offerData.buyerAgentName || '',      84,  605);
    drawText(lastPage, offerData.buyerAgentLicense || '',   372, 605);
    drawText(lastPage, offerData.buyerBrokerName || '',     175, 618);
    drawText(lastPage, offerData.listingAgentName || '',    84,  473);
    drawText(lastPage, offerData.listingAgentLicense || '', 372, 473);
    drawText(lastPage, offerData.listingBrokerName || '',   175, 487);
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

module.exports = { generateRpaPdf };
