const express = require('express');
const { PrismaClient } = require('@prisma/client');
const nodemailer = require('nodemailer');
const auth = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// Add New Gateway
router.post('/', auth, async (req, res) => {
    try {
        const { name, host, port, user, pass, headers } = req.body;

        const gateway = await prisma.gateway.create({
            data: {
                name,
                host,
                port: parseInt(port),
                username: user,
                pass,
                headers: JSON.stringify(headers || []),
                userId: req.user.userId
            }
        });

        res.json(gateway);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to add gateway' });
    }
});

// List Gateways
router.get('/', auth, async (req, res) => {
    try {
        const gateways = await prisma.gateway.findMany({
            where: { userId: req.user.userId }
        });
        res.json(gateways);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch gateways' });
    }
});

// Delete Gateway
router.delete('/:id', auth, async (req, res) => {
    try {
        await prisma.gateway.delete({
            where: { id: req.params.id } // Prisma ensures only if ID matches (add user check ideally)
        });
        res.json({ message: 'Gateway deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete gateway' });
    }
});

// Verify Connection (Test SMTP)
router.post('/verify', auth, async (req, res) => {
    const { host, port, user, pass } = req.body;

    const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465, // true for 465, false for other ports
        auth: {
            user,
            pass
        }
    });

    try {
        await transporter.verify();
        res.json({ success: true, message: 'Connection successful' });
    } catch (error) {
        console.error(error);
        res.status(400).json({ success: false, error: error.message });
    }
});

module.exports = router;
