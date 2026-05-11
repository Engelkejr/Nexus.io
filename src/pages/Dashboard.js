import React from 'react';
import { useApp } from '../context/AppContext';

function StatCard({ title, value, growth }) {
  return (
    <div className="card">
      <h4>{title}</h4>
      <div className="card-body">
        <h2>{value}</h2>
        <span className="growth">{growth}</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { clientes, agendamentos } = useApp();
  const clientesAtivos = clientes.filter(c => c.status === 'Ativo').length;
  const receita = clientes.reduce((sum, c) => sum + c.valor, 0);

  return (
    <div className="page-content">
      <h1>Visão Geral</h1>

      <section className="stats-grid">
        <StatCard 
          title="Total de Clientes" 
          value={clientes.length} 
          growth={`${clientesAtivos} ativos`} 
        />
        <StatCard 
          title="Receita Total" 
          value={`R$ ${receita.toFixed(2).replace('.', ',')}`}
          growth="Acumulado"
        />
        <StatCard 
          title="Agendamentos" 
          value={agendamentos.length}
          growth="Próximos"
        />
        <StatCard 
          title="Taxa de Retenção" 
          value="94%"
          growth="+2.4%"
        />
      </section>

      <div className="data-section">
        <div className="table-container">
          <div className="table-header">
            <h3>Últimos Clientes</h3>
          </div>
          <table className="custom-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Status</th>
                <th>Último Agendamento</th>
                <th>Valor Total</th>
              </tr>
            </thead>
            <tbody>
              {clientes.slice(0, 5).map(cliente => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td><span className={`badge ${cliente.status.toLowerCase()}`}>{cliente.status}</span></td>
                  <td>{new Date(cliente.agendamento).toLocaleDateString('pt-BR')}</td>
                  <td>R$ {cliente.valor.toFixed(2).replace('.', ',')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
