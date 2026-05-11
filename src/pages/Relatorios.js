import React from 'react';
import { useApp } from '../context/AppContext';

export default function Relatorios() {
  const { clientes, agendamentos } = useApp();

  const totalReceita = clientes.reduce((sum, c) => sum + c.valor, 0);
  const clientesAtivos = clientes.filter(c => c.status === 'Ativo').length;
  const clientesPendentes = clientes.filter(c => c.status === 'Pendente').length;
  const clientesInativos = clientes.filter(c => c.status === 'Inativo').length;
  const agendamentosConfirmados = agendamentos.filter(a => a.status === 'Confirmado').length;

  return (
    <div className="page-content">
      <h1>Relatórios</h1>

      <div className="stats-grid">
        <div className="card">
          <h4>Receita Total</h4>
          <div className="card-body">
            <h2>R$ {totalReceita.toFixed(2).replace('.', ',')}</h2>
            <span className="growth">Geral</span>
          </div>
        </div>

        <div className="card">
          <h4>Clientes Ativos</h4>
          <div className="card-body">
            <h2>{clientesAtivos}</h2>
            <span className="growth">{Math.round(clientesAtivos / clientes.length * 100)}%</span>
          </div>
        </div>

        <div className="card">
          <h4>Clientes Pendentes</h4>
          <div className="card-body">
            <h2>{clientesPendentes}</h2>
            <span className="growth">{Math.round(clientesPendentes / clientes.length * 100)}%</span>
          </div>
        </div>

        <div className="card">
          <h4>Agendamentos Confirmados</h4>
          <div className="card-body">
            <h2>{agendamentosConfirmados}</h2>
            <span className="growth">Total: {agendamentos.length}</span>
          </div>
        </div>
      </div>

      <div className="data-section">
        <div className="table-container">
          <div className="table-header">
            <h3>Resumo por Status</h3>
          </div>
          <table className="custom-table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Quantidade</th>
                <th>Percentual</th>
                <th>Receita Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="badge ativo">Ativo</span></td>
                <td>{clientesAtivos}</td>
                <td>{Math.round(clientesAtivos / clientes.length * 100)}%</td>
                <td>R$ {clientes.filter(c => c.status === 'Ativo').reduce((s, c) => s + c.valor, 0).toFixed(2).replace('.', ',')}</td>
              </tr>
              <tr>
                <td><span className="badge pendente">Pendente</span></td>
                <td>{clientesPendentes}</td>
                <td>{Math.round(clientesPendentes / clientes.length * 100)}%</td>
                <td>R$ {clientes.filter(c => c.status === 'Pendente').reduce((s, c) => s + c.valor, 0).toFixed(2).replace('.', ',')}</td>
              </tr>
              <tr>
                <td><span className="badge inativo">Inativo</span></td>
                <td>{clientesInativos}</td>
                <td>{Math.round(clientesInativos / clientes.length * 100)}%</td>
                <td>R$ {clientes.filter(c => c.status === 'Inativo').reduce((s, c) => s + c.valor, 0).toFixed(2).replace('.', ',')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="data-section">
        <div className="table-container">
          <div className="table-header">
            <h3>Clientes com Maior Receita</h3>
          </div>
          <table className="custom-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Empresa</th>
                <th>Valor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {clientes.sort((a, b) => b.valor - a.valor).map(cliente => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td>{cliente.empresa}</td>
                  <td>R$ {cliente.valor.toFixed(2).replace('.', ',')}</td>
                  <td><span className={`badge ${cliente.status.toLowerCase()}`}>{cliente.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
