import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './lib/auth';
import { Layout } from './components/layout/Layout';
import { LoginPage } from './pages/auth/LoginPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { ResidentsPage } from './pages/residents/ResidentsPage';
import { UnitsPage } from './pages/units/UnitsPage';
import { MaintenancePage } from './pages/maintenance/MaintenancePage';
import { FacilitiesPage } from './pages/facilities/FacilitiesPage';
import { VisitorsPage } from './pages/visitors/VisitorsPage';
import { CommunityFeedPage } from './pages/community/CommunityFeedPage';
import { ServicesPage } from './pages/services/ServicesPage';
import { PaymentsPage } from './pages/payments/PaymentsPage';
import { ParcelsPage } from './pages/parcels/ParcelsPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { CommunitiesPage } from './pages/communities/CommunitiesPage';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { token } = useAuthStore();
  if (!token) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="residents" element={<ResidentsPage />} />
          <Route path="units" element={<UnitsPage />} />
          <Route path="maintenance" element={<MaintenancePage />} />
          <Route path="facilities" element={<FacilitiesPage />} />
          <Route path="visitors" element={<VisitorsPage />} />
          <Route path="community" element={<CommunityFeedPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="parcels" element={<ParcelsPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="communities" element={<CommunitiesPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
