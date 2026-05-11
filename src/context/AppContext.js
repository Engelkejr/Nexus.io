import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [clientes, setClientes] = useState([]);
  const [agendamentos, setAgendamentos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Carregar dados iniciais
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [clientesData, agendamentosData] = await Promise.all([
        api.getClientes(),
        api.getAgendamentos()
      ]);
      setClientes(clientesData);
      setAgendamentos(agendamentosData);
    } catch (err) {
      setError(err.message);
      console.error('Erro ao carregar dados:', err);
    } finally {
      setLoading(false);
    }
  };

  const addCliente = async (cliente) => {
    try {
      const newCliente = await api.createCliente(cliente);
      setClientes([...clientes, newCliente]);
      return newCliente;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateCliente = async (id, cliente) => {
    try {
      await api.updateCliente(id, cliente);
      setClientes(clientes.map(c => c.id === id ? { ...c, ...cliente } : c));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteCliente = async (id) => {
    try {
      await api.deleteCliente(id);
      setClientes(clientes.filter(c => c.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const addAgendamento = async (agendamento) => {
    try {
      const newAgendamento = await api.createAgendamento(agendamento);
      setAgendamentos([...agendamentos, newAgendamento]);
      return newAgendamento;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateAgendamento = async (id, agendamento) => {
    try {
      await api.updateAgendamento(id, agendamento);
      setAgendamentos(agendamentos.map(a => a.id === id ? { ...a, ...agendamento } : a));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteAgendamento = async (id) => {
    try {
      await api.deleteAgendamento(id);
      setAgendamentos(agendamentos.filter(a => a.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <AppContext.Provider value={{
      clientes,
      agendamentos,
      loading,
      error,
      loadData,
      addCliente,
      updateCliente,
      deleteCliente,
      addAgendamento,
      updateAgendamento,
      deleteAgendamento
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

