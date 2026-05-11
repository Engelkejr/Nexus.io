import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Agendamentos() {
  const { agendamentos, clientes, addAgendamento, updateAgendamento, deleteAgendamento } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    cliente: '',
    data: '',
    hora: '',
    tipo: 'Reunião',
    status: 'Confirmado'
  });

  const resetForm = () => {
    setFormData({ cliente: '', data: '', hora: '', tipo: 'Reunião', status: 'Confirmado' });
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.cliente || !formData.data || !formData.hora) {
      alert('Cliente, data e hora são obrigatórios');
      return;
    }

    if (editingId) {
      updateAgendamento(editingId, formData);
      setEditingId(null);
    } else {
      addAgendamento(formData);
    }

    resetForm();
    setShowForm(false);
  };

  const handleEdit = (agendamento) => {
    setFormData(agendamento);
    setEditingId(agendamento.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja cancelar este agendamento?')) {
      deleteAgendamento(id);
    }
  };

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Agendamentos</h1>
        <button className="btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          {showForm ? 'Cancelar' : '+ Novo Agendamento'}
        </button>
      </div>

      {showForm && (
        <div className="form-section">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Cliente *</label>
                <select
                  value={formData.cliente}
                  onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                  required
                >
                  <option value="">Selecione um cliente</option>
                  {clientes.map(c => (
                    <option key={c.id} value={c.nome}>{c.nome}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Data *</label>
                <input
                  type="date"
                  value={formData.data}
                  onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Hora *</label>
                <input
                  type="time"
                  value={formData.hora}
                  onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Tipo</label>
                <select value={formData.tipo} onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}>
                  <option>Reunião</option>
                  <option>Consulta</option>
                  <option>Apresentação</option>
                  <option>Planejamento</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Status</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                  <option>Confirmado</option>
                  <option>Pendente</option>
                  <option>Cancelado</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary">
              {editingId ? 'Atualizar' : 'Criar'} Agendamento
            </button>
          </form>
        </div>
      )}

      <div className="data-section">
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Data</th>
                <th>Hora</th>
                <th>Tipo</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {agendamentos.map(agendamento => (
                <tr key={agendamento.id}>
                  <td>{agendamento.cliente}</td>
                  <td>{new Date(agendamento.data).toLocaleDateString('pt-BR')}</td>
                  <td>{agendamento.hora}</td>
                  <td>{agendamento.tipo}</td>
                  <td><span className={`badge ${agendamento.status.toLowerCase()}`}>{agendamento.status}</span></td>
                  <td className="actions">
                    <button className="edit" onClick={() => handleEdit(agendamento)}>Editar</button>
                    <button className="delete" onClick={() => handleDelete(agendamento.id)}>Cancelar</button>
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
