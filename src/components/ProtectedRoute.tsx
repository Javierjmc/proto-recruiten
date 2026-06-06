import { Navigate, Outlet } from 'react-router';

export default function ProtectedRoute() {
    // Verificamos si la sesión de administrador está activa
    const isAdmin = localStorage.getItem('admin_session') === 'active';

    // Si no eres admin, te redirige a la pantalla de login administrativo
    if (!isAdmin) {
        return <Navigate to="/login" replace />;
    }

    // Si eres admin, te deja ver las vistas privadas (Dashboard / Leads)
    return <Outlet />;
}