import { Outlet, useNavigate } from 'react-router';
import SidebarLink from './SidebarLink';
import heroImg from '@/assets/hero.png';

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <aside className="flex w-64 shrink-0 flex-col border-r border-white/5 bg-[var(--color-sidebar-bg)] text-white">
        <div className="flex items-center gap-3 border-b border-white/5 px-5 py-5">
          <img src={heroImg} alt="GTC" className="h-9 w-9" />
          <div>
            <p className="text-sm font-bold leading-tight">Admin Panel</p>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-sidebar-text)]">
              GTC Recruiting
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-[var(--color-sidebar-text)]/70">
            Navegación
          </p>
          <SidebarLink to="/dashboard" icon="📊">Dashboard</SidebarLink>
          <SidebarLink to="/leads" icon="💼">Comercial / Ventas</SidebarLink>
          <SidebarLink to="/vacancies" icon="🔍">Reclutamiento</SidebarLink>
          <SidebarLink to="/talent-pool" icon="👤">Banco de Talentos</SidebarLink>
          <SidebarLink to="/clients" icon="🏢">Clientes</SidebarLink>
        </nav>

        <div className="border-t border-white/5 p-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-sidebar-text)] transition-colors hover:bg-[var(--color-danger)] hover:text-white"
          >
            <span className="text-lg leading-none">🚪</span>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
