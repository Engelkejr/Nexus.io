const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = {
  // Clientes
  getClientes: async () => {
    const response = await fetch(`${API_BASE_URL}/clientes`);
    if (!response.ok) throw new Error('Erro ao buscar clientes');
    return response.json();
  },

  getClienteById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/clientes/${id}`);
    if (!response.ok) throw new Error('Erro ao buscar cliente');
    return response.json();
  },

  createCliente: async (data) => {
    const response = await fetch(`${API_BASE_URL}/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Erro ao criar cliente');
    return response.json();
  },

  updateCliente: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/clientes/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Erro ao atualizar cliente');
    return response.json();
  },

  deleteCliente: async (id) => {
    const response = await fetch(`${API_BASE_URL}/clientes/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Erro ao deletar cliente');
    return response.json();
  },

  // Agendamentos
  getAgendamentos: async () => {
    const response = await fetch(`${API_BASE_URL}/agendamentos`);
    if (!response.ok) throw new Error('Erro ao buscar agendamentos');
    return response.json();
  },

  getAgendamentoById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/agendamentos/${id}`);
    if (!response.ok) throw new Error('Erro ao buscar agendamento');
    return response.json();
  },

  createAgendamento: async (data) => {
    const response = await fetch(`${API_BASE_URL}/agendamentos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Erro ao criar agendamento');
    return response.json();
  },

  updateAgendamento: async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/agendamentos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Erro ao atualizar agendamento');
    return response.json();
  },

  deleteAgendamento: async (id) => {
    const response = await fetch(`${API_BASE_URL}/agendamentos/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Erro ao deletar agendamento');
    return response.json();
  }
};

export default api;
