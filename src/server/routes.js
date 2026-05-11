const express = require('express');
const router = express.Router();
const db = require('./database');

// GET all clients
router.get('/clientes', (req, res) => {
  db.all('SELECT * FROM clientes ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET single client
router.get('/clientes/:id', (req, res) => {
  db.get('SELECT * FROM clientes WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Cliente não encontrado' });
      return;
    }
    res.json(row);
  });
});

// POST new client
router.post('/clientes', (req, res) => {
  const { nome, email, telefone, empresa, status, valor } = req.body;

  if (!nome || !email) {
    res.status(400).json({ error: 'Nome e email são obrigatórios' });
    return;
  }

  db.run(
    'INSERT INTO clientes (nome, email, telefone, empresa, status, valor, agendamento) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [nome, email, telefone || '', empresa || '', status || 'Ativo', parseFloat(valor) || 0, new Date().toISOString().split('T')[0]],
    function(err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.status(201).json({ id: this.lastID, nome, email });
    }
  );
});

// PUT update client
router.put('/clientes/:id', (req, res) => {
  const { nome, email, telefone, empresa, status, valor } = req.body;

  db.run(
    'UPDATE clientes SET nome = ?, email = ?, telefone = ?, empresa = ?, status = ?, valor = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [nome, email, telefone, empresa, status, valor, req.params.id],
    function(err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Cliente não encontrado' });
        return;
      }
      res.json({ message: 'Cliente atualizado com sucesso' });
    }
  );
});

// DELETE client
router.delete('/clientes/:id', (req, res) => {
  db.run('DELETE FROM clientes WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Cliente não encontrado' });
      return;
    }
    res.json({ message: 'Cliente deletado com sucesso' });
  });
});

// GET all appointments
router.get('/agendamentos', (req, res) => {
  db.all('SELECT * FROM agendamentos ORDER BY data DESC, hora DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET single appointment
router.get('/agendamentos/:id', (req, res) => {
  db.get('SELECT * FROM agendamentos WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Agendamento não encontrado' });
      return;
    }
    res.json(row);
  });
});

// POST new appointment
router.post('/agendamentos', (req, res) => {
  const { cliente, data, hora, tipo, status, descricao } = req.body;

  if (!cliente || !data || !hora) {
    res.status(400).json({ error: 'Cliente, data e hora são obrigatórios' });
    return;
  }

  db.run(
    'INSERT INTO agendamentos (cliente, data, hora, tipo, status, descricao) VALUES (?, ?, ?, ?, ?, ?)',
    [cliente, data, hora, tipo || 'Reunião', status || 'Confirmado', descricao || ''],
    function(err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.status(201).json({ id: this.lastID, cliente, data, hora });
    }
  );
});

// PUT update appointment
router.put('/agendamentos/:id', (req, res) => {
  const { cliente, data, hora, tipo, status, descricao } = req.body;

  db.run(
    'UPDATE agendamentos SET cliente = ?, data = ?, hora = ?, tipo = ?, status = ?, descricao = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [cliente, data, hora, tipo, status, descricao, req.params.id],
    function(err) {
      if (err) {
        res.status(400).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Agendamento não encontrado' });
        return;
      }
      res.json({ message: 'Agendamento atualizado com sucesso' });
    }
  );
});

// DELETE appointment
router.delete('/agendamentos/:id', (req, res) => {
  db.run('DELETE FROM agendamentos WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Agendamento não encontrado' });
      return;
    }
    res.json({ message: 'Agendamento deletado com sucesso' });
  });
});

module.exports = router;
