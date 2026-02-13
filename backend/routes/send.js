const express = require('express');
const { PrismaClient } = require('@prisma/client');
const nodemailer = require('nodemailer');

const router = express.Router();
const prisma = new PrismaClient();

// SEND EMAIL
router.post('/', async (req, res) => {
    try {
        const apiKey = req.header('x-api-key');
        if (!apiKey) return res.status(401).json({ error: 'Missing API Key' });

        // 1. Validate API Key
        const keyRecord = await prisma.apiKey.findUnique({
            where: { key: apiKey },
            include: { user: true }
        });

        if (!keyRecord) return res.status(401).json({ error: 'Invalid API Key' });

        const userId = keyRecord.userId;
        const { from, to, subject, html } = req.body;
        const requestedGatewayId = req.header('x-skylab-gateway');

        // 2. Check Suppression List
        const isSuppressed = await prisma.suppression.findFirst({
            where: { userId, email: to }
        });

        if (isSuppressed) {
            await prisma.log.create({
                data: {
                    recipient: to,
                    subject,
                    status: 'Bounced', // Immediately bounce
                    gatewayId: requestedGatewayId || 'system',
                    userId
                }
            });
            return res.status(400).json({ error: `Email ${to} is suppressed (bounced previously).` });
        }

        // 3. Select Gateway
        let transporter;
        let gatewayUsed = 'System Default';

        if (requestedGatewayId) {
            const gateway = await prisma.gateway.findUnique({
                where: { id: requestedGatewayId }
            });

            if (!gateway || gateway.userId !== userId || gateway.status !== 'Active') {
                return res.status(400).json({ error: 'Invalid or Inactive Gateway' });
            }

            transporter = nodemailer.createTransport({
                host: gateway.host,
                port: gateway.port,
                secure: gateway.port === 465,
                auth: { user: gateway.username, pass: gateway.pass }
            });
            gatewayUsed = gateway.name;
        } else {
            // Use System Default (Mock for now, or configured env vars)
            // In a real SaaS, this would be the platform's own high-reputation IP pool
            transporter = nodemailer.createTransport({
                host: 'smtp.ethereal.email', // Placeholder for "System"
                port: 587,
                auth: { user: 'ethereal_user', pass: 'ethereal_pass' }
            });
        }

        // 4. Send Email
        const info = await transporter.sendMail({
            from,
            to,
            subject,
            html // Note: In production, we would inject <img src="tracking_pixel"> here
        });

        // 5. Log Transaction
        const log = await prisma.log.create({
            data: {
                recipient: to,
                subject,
                status: 'Delivered', // Assumed success if no error thrown
                gatewayId: requestedGatewayId,
                userId
            }
        });

        res.json({
            id: log.id,
            status: 'queued',
            message: 'Email queued successfully',
            gateway: gatewayUsed
        });

    } catch (error) {
        console.error("Sending Error:", error);

        // Log the failure if possible
        if (req.body.to) {
            // We can't easily access userId if API key failed, but if we got here, maybe we can.
            // For simplicity, just return error.
        }

        res.status(500).json({ error: error.message || 'Failed to send email' });
    }
});

module.exports = router;
