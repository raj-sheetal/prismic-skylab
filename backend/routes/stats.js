const express = require('express');
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.get('/', auth, async (req, res) => {
    try {
        const userId = req.user.userId;

        const [sent, bounced, delivered] = await Promise.all([
            prisma.log.count({ where: { userId } }),
            prisma.log.count({ where: { userId, status: 'Bounced' } }),
            prisma.log.count({ where: { userId, status: 'Delivered' } })
        ]);

        res.json({
            sent,
            delivered,
            bounced,
            openRate: '0%', // Placeholder until tracking is implemented
            clickRate: '0%'
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

module.exports = router;
