const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../db/database');
const { generateRpaPdf, generateAdPdf, generatePacketPdf } = require('../services/pdfService');

// POST /api/offers/:id/pdf
// Body: { type: 'rpa' | 'ad' | 'packet' }  — defaults to 'packet' when omitted
router.post('/:id/pdf', auth, async (req, res) => {
  try {
    const offer = db
      .prepare('SELECT * FROM offers WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.userId);
    if (!offer) return res.status(404).json({ message: 'Offer not found' });

    const offerData = JSON.parse(offer.data || '{}');
    const id = req.params.id;
    const type = (req.body.type || 'packet').toLowerCase();

    let pdfBuffer;
    let filename;

    if (type === 'rpa') {
      pdfBuffer = await generateRpaPdf(offerData);
      filename = `rpa-${id}.pdf`;
    } else if (type === 'ad') {
      pdfBuffer = await generateAdPdf(offerData);
      filename = `ad-${id}.pdf`;
    } else {
      // 'packet' or any unrecognised value — default to full packet
      pdfBuffer = await generatePacketPdf(offerData);
      filename = `offer-packet-${id}.pdf`;
    }

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ message: 'PDF generation failed', error: err.message });
  }
});

module.exports = router;
