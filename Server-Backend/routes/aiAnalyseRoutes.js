import express from 'express';
import fetch from 'node-fetch';


const router = express.Router();

// POST /api/analyze
router.post('/analyze', async (req, res) => {
    try {
        const { prompt } = req.body;

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': process.env.ANTHROPIC_API_KEY,
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1000,
                messages: [{ role: 'user', content: prompt }],
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error('Claude API error:', errText);
            return res.status(500).json({ error: 'Claude API failed' });
        }

        const data = await response.json();
        res.json(data);

    } catch (err) {
        console.error('Server error:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default router; 