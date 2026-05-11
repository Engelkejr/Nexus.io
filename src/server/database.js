const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'nexus.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar ao banco:', err.message);
  } else {
    console.log('✓ Conectado ao SQLite');
    initializeDatabase();
  }
});

db.run('PRAGMA foreign_keys = ON');

function initializeDatabase() {
  // Usuários
  db.run(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL,
      telefone TEXT,
      empresa TEXT,
      avatar TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Clientes
  db.run(`
    CREATE TABLE IF NOT EXISTS clientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL,
      telefone TEXT,
      empresa TEXT,
      status TEXT DEFAULT 'Ativo',
      valor REAL DEFAULT 0,
      agendamento DATE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Agendamentos
  db.run(`
    CREATE TABLE IF NOT EXISTS agendamentos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cliente TEXT NOT NULL,
      cliente_id INTEGER,
      data DATE NOT NULL,
      hora TIME NOT NULL,
      tipo TEXT DEFAULT 'Reunião',
      status TEXT DEFAULT 'Confirmado',
      descricao TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
    )
  `);

  // Inserir dados de exemplo
  db.run(
    `INSERT OR IGNORE INTO clientes (nome, email, telefone, empresa, status, valor, agendamento) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ['Ana Silva', 'ana@email.com', '(11) 98765-4321', 'Tech Solutions', 'Ativo', 450.00, '2026-05-12']
  );

  db.run(
    `INSERT OR IGNORE INTO clientes (nome, email, telefone, empresa, status, valor, agendamento) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ['Bruno Costa', 'bruno@email.com', '(11) 99876-5432', 'Digital Agency', 'Pendente', 120.50, '2026-05-11']
  );

  db.run(
    `INSERT OR IGNORE INTO clientes (nome, email, telefone, empresa, status, valor, agendamento) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ['Carla Souza', 'carla@email.com', '(11) 97654-3210', 'Marketing Plus', 'Ativo', 890.00, '2026-05-15']
  );

  db.run(
    `INSERT OR IGNORE INTO clientes (nome, email, telefone, empresa, status, valor, agendamento) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ['Diego Lima', 'diego@email.com', '(11) 96543-2109', 'Dev Corp', 'Inativo', 0.00, '2026-04-20']
  );

  db.run(
    `INSERT OR IGNORE INTO clientes (nome, email, telefone, empresa, status, valor, agendamento) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ['Elena Rocha', 'elena@email.com', '(11) 95432-1098', 'Creative Studio', 'Ativo', 1250.00, '2026-05-20']
  );
}

module.exports = db;
