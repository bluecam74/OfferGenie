const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const db = require('../db/database');

// GET /api/offers
router.get('/', auth, (req, res) => {
  try {
    const offers = db
      .prepare('SELECT * FROM offers WHERE user_id = ? ORDER BY updated_at DESC')
      .all(req.user.userId);

    const parsed = offers.map((o) => ({ ...o, data: JSON.parse(o.data || '{}') }));
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// POST /api/offers
router.post('/', auth, (req, res) => {
  try {
    const { title, data } = req.body;
    const result = db
      .prepare('INSERT INTO offers (user_id, title, data) VALUES (?, ?, ?)')
      .run(req.user.userId, title || 'New Offer', JSON.stringify(data || {}));

    const offer = db.prepare('SELECT * FROM offers WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json({ ...offer, data: JSON.parse(offer.data || '{}') });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/offers/:id
router.get('/:id', auth, (req, res) => {
  try {
    const offer = db
      .prepare('SELECT * FROM offers WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.userId);
    if (!offer) return res.status(404).json({ message: 'Offer not found' });
    res.json({ ...offer, data: JSON.parse(offer.data || '{}') });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// PUT /api/offers/:id
router.put('/:id', auth, (req, res) => {
  try {
    const offer = db
      .prepare('SELECT * FROM offers WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.userId);
    if (!offer) return res.status(404).json({ message: 'Offer not found' });

    const existingData = JSON.parse(offer.data || '{}');
    const newData = { ...existingData, ...(req.body.data || {}) };

    // Auto-generate title from property address if still default
    let title = req.body.title || offer.title;
    if (title === 'New Offer' && newData.propertyAddress) {
      title = newData.propertyAddress;
    }

    db.prepare(`
      UPDATE offers
      SET title = ?, status = ?, current_step = ?, data = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      title,
      req.body.status || offer.status,
      req.body.current_step !== undefined ? req.body.current_step : offer.current_step,
      JSON.stringify(newData),
      req.params.id
    );

    const updated = db.prepare('SELECT * FROM offers WHERE id = ?').get(req.params.id);
    res.json({ ...updated, data: JSON.parse(updated.data || '{}') });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// DELETE /api/offers/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    const offer = db
      .prepare('SELECT * FROM offers WHERE id = ? AND user_id = ?')
      .get(req.params.id, req.user.userId);
    if (!offer) return res.status(404).json({ message: 'Offer not found' });

    db.prepare('DELETE FROM offers WHERE id = ?').run(req.params.id);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
