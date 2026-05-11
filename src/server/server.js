const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const db = require('./database');
const routes = require('./routes');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// API Routes
app.use('/api', routes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend rodando com sucesso' });
});

const PORT = process.env.REACT_APP_API_PORT || 5000;

app.listen(PORT, () => {
  console.log(`\n✓ Backend rodando em http://localhost:${PORT}`);
  console.log(`✓ CORS habilitado`);
  console.log(`✓ Banco de dados: SQLite (nexus.db)\n`);
});

module.exports = app;
