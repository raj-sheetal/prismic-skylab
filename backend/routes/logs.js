const express = require('express');
const { PrismaClient } = require('@prisma/client');
const auth = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// GET Logs (Paginated)
router.get('/', auth, async (req, res) => {
    try {
        const { page = 1, limit = 50, status } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const where = {
            userId: req.user.userId,
            ...(status && { status })
        };

        const [logs, total] = await prisma.$transaction([
            prisma.log.findMany({
                where,
                skip,
                take: parseInt(limit),
                orderBy: { timestamp: 'desc' }
            }),
            prisma.log.count({ where })
        ]);

        res.json({
            data: logs,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / parseInt(limit))
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch logs' });
    }
});

module.exports = router;
