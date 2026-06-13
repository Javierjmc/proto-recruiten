import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider } from '@/lib/auth';

// Imports de vistas
import FormView from './routes/public/FormView';
import LoginView from './routes/public/LoginView';
import DashboardView from './routes/admin/DashboardView';
import LeadsView from './routes/admin/LeadsView';
import VacanciesView from './routes/admin/VacanciesView';
import TalentPoolView from './routes/admin/TalentPoolView';
import ClientsView from './routes/admin/ClientsView';

// Guardianes y Layouts
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/layouts/AdminLayout';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Vistas públicas individuales */}
          <Route path="/" element={<FormView />} />
          <Route path="/login" element={<LoginView />} />

          {/* 🔒 Zona Protegida */}
          <Route element={<ProtectedRoute />}>
            
            {/* 🛠️ Zona con diseño de Administrador Anidado */}
            <Route element={<AdminLayout />}>
              <Route path="/dashboard" element={<DashboardView />} />
              <Route path="/leads" element={<LeadsView />} />
              <Route path="/vacancies" element={<VacanciesView />} />
              <Route path="/talent-pool" element={<TalentPoolView />} />
              <Route path="/clients" element={<ClientsView />} />
            </Route>

          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}