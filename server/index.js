require('dotenv').config();
const express = require('express');
const cors = require('cors');
const oracle = require('./db/oracle');
const { conn } = require('./db/mongo');
const employeeRoutes = require('./routes/employees');
const documentRoutes = require('./routes/documents');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/employees', employeeRoutes);
app.use('/api/documents', documentRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Start Server
app.listen(PORT, async () => {
  try {
    await oracle.initialize();
    console.log(`Server running on port ${PORT}`);
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
});

// Graceful Shutdown
process.on('SIGTERM', async () => {
    console.log('Closing database connections...');
    await oracle.close();
    process.exit(0);
});
