const express = require('express');
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// GET API Keys
router.get('/', auth, async (req, res) => {
    try {
        const keys = await prisma.apiKey.findMany({
            where: { userId: req.user.userId },
            orderBy: { createdAt: 'desc' }
        });
        res.json(keys);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch API keys' });
    }
});

// CREATE API Key
router.post('/', auth, async (req, res) => {
    try {
        const { name } = req.body;
        const key = `sk_${Math.random().toString(36).substr(2, 9)}_${Date.now().toString(36)}`;

        const newKey = await prisma.apiKey.create({
            data: {
                key,
                name: name || 'New Key',
                userId: req.user.userId
            }
        });

        res.json(newKey);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create API key' });
    }
});

// DELETE API Key
router.delete('/:id', auth, async (req, res) => {
    try {
        // Ensure user owns the key
        const count = await prisma.apiKey.count({
            where: { id: req.params.id, userId: req.user.userId }
        });

        if (count === 0) return res.status(404).json({ error: 'Key not found' });

        await prisma.apiKey.delete({
            where: { id: req.params.id }
        });

        res.json({ message: 'Key deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete API key' });
    }
});

module.exports = router;
