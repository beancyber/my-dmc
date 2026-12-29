import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import ReportCards from './pages/ReportCards';
import Payments from './pages/Payments';
import SPPFormats from './pages/SPPFormats';
import Compensations from './pages/Compensations';
import Assets from './pages/Assets';
import Certificates from './pages/Certificates';
import UserManagement from './pages/UserManagement';
import Schools from './pages/Schools';
import { type ReactNode } from 'react';

function PrivateRoute({ children, roles }: { children: ReactNode; roles?: string[] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return <>{children}</>;
}

function AppRoutes() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/sekolah" element={<PrivateRoute roles={['admin']}><Schools /></PrivateRoute>} />
        <Route path="/siswa" element={<Students />} />
        <Route path="/pengajar" element={<PrivateRoute roles={['admin']}><Teachers /></PrivateRoute>} />
        <Route path="/rapor" element={<ReportCards />} />
        <Route path="/pembayaran" element={<PrivateRoute roles={['admin']}><Payments /></PrivateRoute>} />
        <Route path="/spp" element={<PrivateRoute roles={['admin']}><SPPFormats /></PrivateRoute>} />
        <Route path="/kompensasi" element={<PrivateRoute roles={['admin']}><Compensations /></PrivateRoute>} />
        <Route path="/aset" element={<Assets />} />
        <Route path="/sertifikat" element={<PrivateRoute roles={['admin']}><Certificates /></PrivateRoute>} />
        <Route path="/pengguna" element={<PrivateRoute roles={['admin']}><UserManagement /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AuthProvider>
        <DataProvider>
          <AppRoutes />
        </DataProvider>
      </AuthProvider>
    </HashRouter>
  );
}
