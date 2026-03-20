const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../db');

const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

router.post('/subscribe', authenticate, async (req, res) => {
    const { plan_type } = req.body;
    const amount = plan_type === 'Yearly' ? 99.99 : 9.99;
    
    const renewal_date = new Date();
    renewal_date.setDate(renewal_date.getDate() + (plan_type === 'Yearly' ? 365 : 30));
    const formatted_date = renewal_date.toISOString().split('T')[0];

    try {
        await db.query('UPDATE users SET subscription_type = ?, subscription_status = ?, renewal_date = ? WHERE id = ?', 
            [plan_type, 'Active', formatted_date, req.user.id]);
        await db.query('INSERT INTO payments (user_id, amount, plan_type) VALUES (?, ?, ?)', 
            [req.user.id, amount, plan_type]);
        res.json({ message: 'Payment Successful', subscription_status: 'Active' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/add-score', authenticate, async (req, res) => {
    const { score, date } = req.body;
    try {
        const [scores] = await db.query('SELECT * FROM scores WHERE user_id = ? ORDER BY date ASC, created_at ASC', [req.user.id]);
        
        if (scores.length >= 5) {
            const oldest = scores[0];
            await db.query('DELETE FROM scores WHERE id = ?', [oldest.id]);
        }

        await db.query('INSERT INTO scores (user_id, score, date) VALUES (?, ?, ?)', [req.user.id, score, date]);
        res.json({ message: 'Score added' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/get-scores', authenticate, async (req, res) => {
    try {
        const [scores] = await db.query('SELECT * FROM scores WHERE user_id = ? ORDER BY date DESC, created_at DESC', [req.user.id]);
        res.json(scores);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/select-charity', authenticate, async (req, res) => {
    const { charity, percentage } = req.body;
    try {
        await db.query('UPDATE users SET charity = ?, charity_percentage = ? WHERE id = ?', [charity, percentage, req.user.id]);
        res.json({ message: 'Charity updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// NEW: Get dynamic charities from DB
router.get('/charities', async (req, res) => {
    try {
        const [charities] = await db.query('SELECT * FROM charities WHERE active = TRUE');
        res.json(charities);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// NEW: Fetch user draw results (winnings)
router.get('/draw-results', authenticate, async (req, res) => {
    try {
        const [results] = await db.query(`
            SELECT d.numbers, d.date as draw_date, r.matches, r.winnings, r.verification_status, r.proof_url, r.id as result_id
            FROM draw_results r
            JOIN draws d ON r.draw_id = d.id
            WHERE r.user_id = ?
            ORDER BY d.date DESC
        `, [req.user.id]);
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// NEW: Upload proof for winning
router.post('/upload-proof', authenticate, async (req, res) => {
    const { result_id, proof_url } = req.body;
    try {
        await db.query('UPDATE draw_results SET proof_url = ?, verification_status = "Pending" WHERE id = ? AND user_id = ?', 
            [proof_url, result_id, req.user.id]);
        res.json({ message: 'Proof uploaded successfully. Awaiting Admin verification.' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
