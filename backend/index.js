const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// Import Routes (Placeholders)
const authRoutes = require('./routes/auth');

const gatewayRoutes = require('./routes/gateways');

const sendRoutes = require('./routes/send');

const logsRoutes = require('./routes/logs');
const apiKeysRoutes = require('./routes/api-keys');
const statsRoutes = require('./routes/stats');

app.use('/auth', authRoutes);
app.use('/gateways', gatewayRoutes);
app.use('/v1/send', sendRoutes);
app.use('/logs', logsRoutes);
app.use('/api-keys', apiKeysRoutes);
app.use('/stats', statsRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
