const express = require('express');
const router = express.Router();
const Reel = require('../models/Reel');

router.patch('/api/v2/reels/:id/endorse', async (req, res, next) => {
  try {
    // Concurrency Guard: Dùng $inc để tránh race condition
    const updated = await Reel.findByIdAndUpdate(
      req.params.id,
      { $inc: { endorsements: 1 } }, 
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Reel not found' });
    }

    res.json(updated);
  } catch (err) {
    next(err); // Express 5 Error Handling
  }
});

module.exports = router;