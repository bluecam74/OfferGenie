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
    page.drawText('X', { x, y, size, font, color: rgb(0, 0.08, 0.42) });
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
  // Page 1 — Agency confirmation checkboxes (sourced from adForm)
  // Same 8 fields as the AD form; drawn on RPA page 1.
  //   sellerBrokerageFirmType  seller_only   x=180  y=530
  //   sellerBrokerageFirmType  dual_agent    x=245  y=530
  //   sellerAgentRole          sellers_agent x=140  y=505
  //   sellerAgentRole          dual_agent    x=365  y=505
  //   buyerBrokerageFirmType   buyer_only    x=180  y=480
  //   buyerBrokerageFirmType   dual_agent    x=245  y=480
  //   buyerAgentRole           buyers_agent  x=140  y=460
  //   buyerAgentRole           dual_agent    x=365  y=460
  // ---------------------------------------------------------------
  const agentInfo = offerData.agentInfo || {};
  const adForm = offerData.adForm || {};

  // Seller's Brokerage Firm
  const sbt = (adForm.sellerBrokerageFirmType || '').toLowerCase();
  if (sbt === 'seller_only') drawCheck(firstPage, 184, 530);
  else if (sbt === 'dual_agent') drawCheck(firstPage, 245, 530);

  // Seller's Agent
  const sar = (adForm.sellerAgentRole || '').toLowerCase();
  if (sar === 'sellers_agent') drawCheck(firstPage, 134, 505);
  else if (sar === 'dual_agent') drawCheck(firstPage, 365, 505);

  // Buyer's Brokerage Firm
  const bbt = (adForm.buyerBrokerageFirmType || '').toLowerCase();
  if (bbt === 'buyer_only') drawCheck(firstPage, 185, 484);
  else if (bbt === 'dual_agent') drawCheck(firstPage, 245, 480);

  // Buyer's Agent
  const bar_ = (adForm.buyerAgentRole || '').toLowerCase();
  if (bar_ === 'buyers_agent') drawCheck(firstPage, 135, 460);
  else if (bar_ === 'dual_agent') drawCheck(firstPage, 365, 460);

  // ---------------------------------------------------------------
  // Page 1 — Agency confirmation text fields (brokerage & agent names/licenses)
  // ---------------------------------------------------------------
  // Seller's Brokerage Firm
  if (agentInfo.sellerBrokerageName)   firstPage.drawText(agentInfo.sellerBrokerageName,   { x: 180, y: 541, font, size: 10, color: rgb(0, 0.08, 0.42) });
  // Seller Brokerage License Number
  if (agentInfo.sellerBrokerageDRELic) firstPage.drawText(agentInfo.sellerBrokerageDRELic, { x: 520, y: 541, font, size: 10, color: rgb(0, 0.08, 0.42) });
  // Seller's Agent
  if (agentInfo.sellerAgentName)       firstPage.drawText(agentInfo.sellerAgentName,       { x: 180, y: 518, font, size: 10, color: rgb(0, 0.08, 0.42) });
  // Seller Agent License Number
  if (agentInfo.sellerAgentDRELic)     firstPage.drawText(agentInfo.sellerAgentDRELic,     { x: 520, y: 518, font, size: 10, color: rgb(0, 0.08, 0.42) });
  // Buyer's Brokerage Firm
  if (agentInfo.brokerageName)         firstPage.drawText(agentInfo.brokerageName,         { x: 180, y: 493, font, size: 10, color: rgb(0, 0.08, 0.42) });
  // Buyer Brokerage License Number
  if (agentInfo.brokerageDRELic)       firstPage.drawText(agentInfo.brokerageDRELic,       { x: 520, y: 493, font, size: 10, color: rgb(0, 0.08, 0.42) });
  // Buyer's Agent
  if (agentInfo.agentName)             firstPage.drawText(agentInfo.agentName,             { x: 180, y: 472, font, size: 10, color: rgb(0, 0.08, 0.42) });
  // Buyer Agent License Number
  if (agentInfo.agentDRELic)           firstPage.drawText(agentInfo.agentDRELic,           { x: 520, y: 472, font, size: 10, color: rgb(0, 0.08, 0.42) });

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
    drawText(lastPage, agentInfo.agentName || '',           84,  605);
    drawText(lastPage, agentInfo.agentDRELic || '',         372, 605);
    drawText(lastPage, agentInfo.brokerageName || '',       175, 618);
    drawText(lastPage, agentInfo.sellerAgentName || '',     84,  473);
    drawText(lastPage, agentInfo.sellerAgentDRELic || '',   372, 473);
    drawText(lastPage, agentInfo.sellerBrokerageName || '', 175, 487);
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

async function generateAdPdf(offerData) {
  const templatePath = path.join(__dirname, '../../../assets/AD_AgentDisclosure.pdf');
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
    page.drawText('X', { x, y, size, font, color: rgb(0, 0.08, 0.42) });
  };

  // Today's date — MM/DD/YYYY
  const now = new Date();
  const dateStr = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`;

  // Full address string
  const fullAddress = [offerData.propertyAddress, offerData.city, offerData.zipCode]
    .filter(Boolean)
    .join(', ');

  const agentInfo = offerData.agentInfo || {};
  const ad = offerData.adForm || {};

  // ---------------------------------------------------------------
  // Page 1 — Calibrated coordinates (612 × 864 pt, y=0 at bottom)
  // Buyer acknowledgment + Agent/Brokerage section (bottom of page)
  // ---------------------------------------------------------------

  // Buyer 1
  drawText(firstPage, ad.buyer1Name || offerData.buyerName || '', 170, 162);
  drawText(firstPage, dateStr,                                     500, 162);

  // Buyer 2 (optional — only draw if supplied)
  if (ad.buyer2Name) {
    drawText(firstPage, ad.buyer2Name, 170, 142);
    drawText(firstPage, dateStr,       500, 142);
  }

  // Brokerage
  drawText(firstPage, agentInfo.brokerageName   || '', 75,  122);
  drawText(firstPage, agentInfo.brokerageDRELic || '', 525, 122);

  // Agent
  drawText(firstPage, agentInfo.agentName   || '', 75,  102);
  drawText(firstPage, agentInfo.agentDRELic || '', 375, 102);
  drawText(firstPage, dateStr,                    500, 102);

  // ---------------------------------------------------------------
  // Page 2 — Agency relationship checkboxes
  // Coordinates are exact user-supplied values — no axis conversion.
  //   sellerBrokerageFirmType  seller_only   x=170  y=382
  //   sellerBrokerageFirmType  dual_agent    x=230  y=382
  //   sellerAgentRole          sellers_agent x=117  y=361
  //   sellerAgentRole          dual_agent    x=337  y=361
  //   buyerBrokerageFirmType   buyer_only    x=170  y=340
  //   buyerBrokerageFirmType   dual_agent    x=231  y=340
  //   buyerAgentRole           buyers_agent  x=123  y=319
  //   buyerAgentRole           dual_agent    x=358  y=319
  // ---------------------------------------------------------------
  if (pages.length > 1) {
    const page2 = pages[1];

    // Seller's Brokerage Firm
    const sbt = (ad.sellerBrokerageFirmType || '').toLowerCase();
    if (sbt === 'seller_only') drawCheck(page2, 170, 382);
    else if (sbt === 'dual_agent') drawCheck(page2, 230, 382);

    // Seller's Agent
    const sar = (ad.sellerAgentRole || '').toLowerCase();
    if (sar === 'sellers_agent') drawCheck(page2, 117, 361);
    else if (sar === 'dual_agent') drawCheck(page2, 337, 361);

    // Buyer's Brokerage Firm
    const bbt = (ad.buyerBrokerageFirmType || '').toLowerCase();
    if (bbt === 'buyer_only') drawCheck(page2, 170, 340);
    else if (bbt === 'dual_agent') drawCheck(page2, 231, 340);

    // Buyer's Agent
    const bar_ = (ad.buyerAgentRole || '').toLowerCase();
    if (bar_ === 'buyers_agent') drawCheck(page2, 123, 319);
    else if (bar_ === 'dual_agent') drawCheck(page2, 358, 319);
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}

async function generatePacketPdf(offerData) {
  const rpaPdfBytes = await generateRpaPdf(offerData);
  const adPdfBytes = await generateAdPdf(offerData);

  const packetDoc = await PDFDocument.create();

  const rpaDoc = await PDFDocument.load(rpaPdfBytes);
  const adDoc = await PDFDocument.load(adPdfBytes);

  const rpaPages = await packetDoc.copyPages(rpaDoc, rpaDoc.getPageIndices());
  rpaPages.forEach(p => packetDoc.addPage(p));

  const adPages = await packetDoc.copyPages(adDoc, adDoc.getPageIndices());
  adPages.forEach(p => packetDoc.addPage(p));

  const packetBytes = await packetDoc.save();
  return Buffer.from(packetBytes);
}

module.exports = { generateRpaPdf, generateAdPdf, generatePacketPdf };
