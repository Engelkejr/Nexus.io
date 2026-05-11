import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Configuracoes() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    nome: user?.name || 'João Rosa',
    email: user?.email || 'joao@email.com',
    telefone: '(11) 98765-4321',
    empresa: 'Nexus.io',
    tema: 'escuro'
  });

  const handleSave = () => {
    alert('Configurações salvas com sucesso!');
  };

  return (
    <div className="page-content">
      <h1>Configurações</h1>

      <div className="settings-section">
        <h2>Perfil do Usuário</h2>
        <div className="form-section">
          <div className="form-row">
            <div className="form-group">
              <label>Nome Completo</label>
              <input
                type="text"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
              />
            </div>
            <div className="form-group">
              <label>Empresa</label>
              <input
                type="text"
                value={formData.empresa}
                onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
              />
            </div>
          </div>

          <button className="btn-primary" onClick={handleSave}>
            Salvar Alterações
          </button>
        </div>
      </div>

      <div className="settings-section">
        <h2>Preferências</h2>
        <div className="form-section">
          <div className="form-row">
            <div className="form-group">
              <label>Tema</label>
              <select value={formData.tema} onChange={(e) => setFormData({ ...formData, tema: e.target.value })}>
                <option value="escuro">Escuro</option>
                <option value="claro">Claro</option>
                <option value="auto">Automático</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h2>Segurança</h2>
        <div className="form-section">
          <div className="form-group">
            <label>Alterar Senha</label>
            <input type="password" placeholder="Senha atual" />
            <input type="password" placeholder="Nova senha" style={{ marginTop: '10px' }} />
            <input type="password" placeholder="Confirmar nova senha" style={{ marginTop: '10px' }} />
            <button className="btn-primary" style={{ marginTop: '15px' }}>
              Atualizar Senha
            </button>
          </div>
        </div>
      </div>

      <div className="settings-section danger">
        <h2>Zona de Perigo</h2>
        <p>Ações irreversíveis para sua conta</p>
        <button className="btn-danger">Deletar Conta</button>
      </div>
    </div>
  );
}
