import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Clientes() {
  const { clientes, addCliente, updateCliente, deleteCliente } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    status: 'Ativo',
    valor: ''
  });

  const resetForm = () => {
    setFormData({ nome: '', email: '', telefone: '', empresa: '', status: 'Ativo', valor: '' });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.nome || !formData.email) {
      alert('Nome e email são obrigatórios');
      return;
    }

    if (editingId) {
      updateCliente(editingId, {
        ...formData,
        valor: parseFloat(formData.valor) || 0,
        agendamento: new Date().toISOString().split('T')[0]
      });
      setEditingId(null);
    } else {
      addCliente({
        ...formData,
        valor: parseFloat(formData.valor) || 0,
        agendamento: new Date().toISOString().split('T')[0]
      });
    }

    resetForm();
    setShowForm(false);
  };

  const handleEdit = (cliente) => {
    setFormData({
      nome: cliente.nome,
      email: cliente.email,
      telefone: cliente.telefone,
      empresa: cliente.empresa,
      status: cliente.status,
      valor: cliente.valor.toString()
    });
    setEditingId(cliente.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja deletar este cliente?')) {
      deleteCliente(id);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Gestão de Clientes</h1>
        <button className="btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'Cancelar' : '+ Novo Cliente'}
        </button>
      </div>

      {showForm && (
        <div className="form-section">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Nome *</label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  placeholder="Nome completo"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Telefone</label>
                <input
                  type="text"
                  value={formData.telefone}
                  onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                  placeholder="(11) 98765-4321"
                />
              </div>
              <div className="form-group">
                <label>Empresa</label>
                <input
                  type="text"
                  value={formData.empresa}
                  onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                  placeholder="Nome da empresa"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                  <option>Ativo</option>
                  <option>Pendente</option>
                  <option>Inativo</option>
                </select>
              </div>
              <div className="form-group">
                <label>Valor Contrato (R$)</label>
                <input
                  type="number"
                  value={formData.valor}
                  onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary">
              {editingId ? 'Atualizar' : 'Criar'} Cliente
            </button>
          </form>
        </div>
      )}

      <div className="data-section">
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Empresa</th>
                <th>Status</th>
                <th>Valor</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map(cliente => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td>{cliente.email}</td>
                  <td>{cliente.empresa}</td>
                  <td><span className={`badge ${cliente.status.toLowerCase()}`}>{cliente.status}</span></td>
                  <td>R$ {cliente.valor.toFixed(2).replace('.', ',')}</td>
                  <td className="actions">
                    <button className="edit" onClick={() => handleEdit(cliente)}>Editar</button>
                    <button className="delete" onClick={() => handleDelete(cliente.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
