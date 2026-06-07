import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">BolsaEmpleo</div>
        <nav>
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/buscar">Buscar</NavLink>
          {!user && <NavLink to="/registro/empresa">Empresa</NavLink>}
          {!user && <NavLink to="/registro/oferente">Oferente</NavLink>}
          {!user && <NavLink to="/login">Login</NavLink>}
          {user?.role === 'ROLE_EMPRESA' && <NavLink to="/empresa">Mi panel</NavLink>}
          {user?.role === 'ROLE_OFERENTE' && <NavLink to="/oferente">Mi panel</NavLink>}
          {user?.role === 'ROLE_ADMIN' && <NavLink to="/admin">Administración</NavLink>}
        </nav>
        {user && (
          <div className="user-box">
            <span>{user.displayName}</span>
            <button type="button" className="ghost-button" onClick={handleLogout}>Salir</button>
          </div>
        )}
      </header>
      <main className="page-container">
        <Outlet />
      </main>
      <footer className="footer">
        <div>
          <strong>Bolsa de Empleo</strong>
          <div className="muted small">Total Soft Inc.</div>
        </div>
        <div className="footer-right">
          <div>Contacto: info@bolsaempleo.local</div>
          <div>SPA React + Spring Boot</div>
        </div>
      </footer>
    </div>
  );
}
