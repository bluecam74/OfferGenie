const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../db/database');
const { generateRpaPdf } = require('../services/pdfService');

// POST /api/offers/:id/pdf
router.post('/:id/pdf', auth, async (req, res) => {
  try {
    const offer = db
      .prepare('SELECT * FROM offers WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.userId);
    if (!offer) return res.status(404).json({ message: 'Offer not found' });

    const offerData = JSON.parse(offer.data || '{}');
    const pdfBuffer = await generateRpaPdf(offerData);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="offer-${req.params.id}.pdf"`);
    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ message: 'PDF generation failed', error: err.message });
  }
});

module.exports = router;
