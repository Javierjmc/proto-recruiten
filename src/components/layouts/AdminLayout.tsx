import { Outlet, useNavigate } from 'react-router';
import SidebarLink from './SidebarLink';
import { useAuth, useDepartment, useProfile } from '@/lib/auth';
import heroImg from '@/assets/hero.png';

const DEPARTMENT_ICONS: Record<string, string> = {
  ventas: '💼',
  rrhh: '👥',
  contabilidad: '📊',
  marketing: '📈',
  calidad: '✅',
};

const DEPARTMENT_COLORS: Record<string, string> = {
  ventas: 'bg-green-500/20 text-green-400',
  rrhh: 'bg-blue-500/20 text-blue-400',
  contabilidad: 'bg-amber-500/20 text-amber-400',
  marketing: 'bg-pink-500/20 text-pink-400',
  calidad: 'bg-purple-500/20 text-purple-400',
};

export default function AdminLayout() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const department = useDepartment();
  const profile = useProfile();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const departmentSlug = department?.slug || 'unknown';
  const departmentIcon = DEPARTMENT_ICONS[departmentSlug] || '🏢';
  const departmentColor = DEPARTMENT_COLORS[departmentSlug] || 'bg-gray-500/20 text-gray-400';
  const userName = profile?.full_name || user?.user?.email || 'Usuario';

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

        <div className="border-t border-white/5 p-3 space-y-3">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${departmentColor}`}>
              {departmentIcon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{userName}</p>
              <p className={`text-[11px] font-medium ${departmentColor}`}>
                {departmentIcon} {department?.name || 'Sin departamento'}
              </p>
            </div>
          </div>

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