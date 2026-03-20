const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../db');

const authenticateAdmin = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded.is_admin) return res.status(403).json({ error: 'Forbidden' });
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

router.get('/users', authenticateAdmin, async (req, res) => {
    try {
        const [users] = await db.query('SELECT id, email, subscription_type, subscription_status, charity, charity_percentage FROM users');
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/run-draw', authenticateAdmin, async (req, res) => {
    try {
        let numbers = [];
        while(numbers.length < 5) {
            let r = Math.floor(Math.random() * 45) + 1;
            if(numbers.indexOf(r) === -1) numbers.push(r);
        }
        
        const totalPool = 1000.00; // Mock pool size

        // 1. Insert Draw
        const [drawResult] = await db.query('INSERT INTO draws (numbers, total_pool) VALUES (?, ?)', [JSON.stringify(numbers), totalPool]);
        const drawId = drawResult.insertId;

        // 2. Fetch all users and their scores
        // Only active users are eligible (based on MVP rules)
        const [scores] = await db.query(`
            SELECT s.user_id, s.score 
            FROM scores s 
            JOIN users u ON s.user_id = u.id 
            WHERE u.subscription_status = 'Active'
        `);

        // Map scores to users
        const userMap = {};
        scores.forEach(s => {
            if(!userMap[s.user_id]) userMap[s.user_id] = [];
            userMap[s.user_id].push(s.score);
        });

        // Calculate matches
        let match5Count = 0;
        let match4Count = 0;
        let match3Count = 0;

        const resultsToInsert = [];

        Object.keys(userMap).forEach(userId => {
            const userScores = userMap[userId];
            const matches = userScores.filter(s => numbers.includes(s)).length;
            
            if (matches >= 3) {
                if (matches === 5) match5Count++;
                if (matches === 4) match4Count++;
                if (matches === 3) match3Count++;

                resultsToInsert.push({
                    user_id: parseInt(userId),
                    matches: matches,
                    winnings: 0 // Will calculate in next step
                });
            }
        });

        // 3. Calculate Winnings
        const pool5 = totalPool * 0.40;
        const pool4 = totalPool * 0.35;
        const pool3 = totalPool * 0.25;

        for (let i = 0; i < resultsToInsert.length; i++) {
            const r = resultsToInsert[i];
            if (r.matches === 5) r.winnings = pool5 / match5Count;
            if (r.matches === 4) r.winnings = pool4 / match4Count;
            if (r.matches === 3) r.winnings = pool3 / match3Count;

            await db.query(
                'INSERT INTO draw_results (draw_id, user_id, matches, winnings) VALUES (?, ?, ?, ?)',
                [drawId, r.user_id, r.matches, r.winnings.toFixed(2)]
            );
        }

        res.json({ message: 'Draw successful! Winnings automatically calculated.', numbers });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/get-draw', async (req, res) => {
    try {
        const [draws] = await db.query('SELECT * FROM draws ORDER BY date DESC LIMIT 1');
        res.json(draws.length > 0 ? draws[0] : null);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Manage Charities
router.post('/charity', authenticateAdmin, async (req, res) => {
    try {
        const { name, description, logo_url } = req.body;
        await db.query('INSERT INTO charities (name, description, logo_url) VALUES (?, ?, ?)', [name, description, logo_url]);
        res.json({ message: 'Charity added' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Admin: Verify Winners
router.post('/verify-winner', authenticateAdmin, async (req, res) => {
    try {
        const { result_id, status } = req.body; // status = 'Approved' or 'Rejected'
        await db.query('UPDATE draw_results SET verification_status = ? WHERE id = ?', [status, result_id]);
        res.json({ message: `Winner ${status}` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/winners', authenticateAdmin, async (req, res) => {
    try {
        const [winners] = await db.query(`
            SELECT d.*, u.email 
            FROM draw_results d 
            JOIN users u ON d.user_id = u.id 
            ORDER BY d.id DESC
        `);
        res.json(winners);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
