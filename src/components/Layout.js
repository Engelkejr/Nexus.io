import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Clientes', path: '/clientes' },
    { name: 'Agendamentos', path: '/agendamentos' },
    { name: 'Relatórios', path: '/relatorios' },
    { name: 'Configurações', path: '/configuracoes' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="container">
      <aside className={`sidebar ${isMenuOpen ? 'open' : ''}`}>
        <div className="logo">NEXUS<span>.io</span></div>
        <nav>
          {menuItems.map(item => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => {
                e.preventDefault();
                navigate(item.path);
                setIsMenuOpen(false);
              }}
              className={window.location.pathname === item.path ? 'active' : ''}
            >
              {item.name}
            </a>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            Sair da Conta
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="header">
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
          <div className="header-spacer"></div>
          <div className="user-profile">
            <span>{user?.name}</span>
            <div className="avatar">{user?.avatar}</div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
