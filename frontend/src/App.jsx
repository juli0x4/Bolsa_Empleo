import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/public/HomePage';
import SearchJobsPage from './pages/public/SearchJobsPage';
import LoginPage from './pages/public/LoginPage';
import RegisterCompanyPage from './pages/public/RegisterCompanyPage';
import RegisterCandidatePage from './pages/public/RegisterCandidatePage';
import CompanyDashboardPage from './pages/company/CompanyDashboardPage';
import CompanyJobsPage from './pages/company/CompanyJobsPage';
import CompanyCandidatesPage from './pages/company/CompanyCandidatesPage';
import CandidateDetailPage from './pages/company/CandidateDetailPage';
import CandidateDashboardPage from './pages/candidate/CandidateDashboardPage';
import CandidateSkillsPage from './pages/candidate/CandidateSkillsPage';
import CandidateCvPage from './pages/candidate/CandidateCvPage';
import CandidateJobsPage from './pages/candidate/CandidateJobsPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminCompaniesPage from './pages/admin/AdminCompaniesPage';
import AdminCandidatesPage from './pages/admin/AdminCandidatesPage';
import AdminFeaturesPage from './pages/admin/AdminFeaturesPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="buscar" element={<SearchJobsPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="registro/empresa" element={<RegisterCompanyPage />} />
        <Route path="registro/oferente" element={<RegisterCandidatePage />} />

        <Route path="empresa" element={<ProtectedRoute roles={['ROLE_EMPRESA']}><CompanyDashboardPage /></ProtectedRoute>} />
        <Route path="empresa/puestos" element={<ProtectedRoute roles={['ROLE_EMPRESA']}><CompanyJobsPage /></ProtectedRoute>} />
        <Route path="empresa/puestos/:jobId/candidatos" element={<ProtectedRoute roles={['ROLE_EMPRESA']}><CompanyCandidatesPage /></ProtectedRoute>} />
        <Route path="empresa/candidatos/:candidateId" element={<ProtectedRoute roles={['ROLE_EMPRESA']}><CandidateDetailPage /></ProtectedRoute>} />

        <Route path="oferente" element={<ProtectedRoute roles={['ROLE_OFERENTE']}><CandidateDashboardPage /></ProtectedRoute>} />
        <Route path="oferente/habilidades" element={<ProtectedRoute roles={['ROLE_OFERENTE']}><CandidateSkillsPage /></ProtectedRoute>} />
        <Route path="oferente/cv" element={<ProtectedRoute roles={['ROLE_OFERENTE']}><CandidateCvPage /></ProtectedRoute>} />
        <Route path="oferente/puestos" element={<ProtectedRoute roles={['ROLE_OFERENTE']}><CandidateJobsPage /></ProtectedRoute>} />

        <Route path="admin" element={<ProtectedRoute roles={['ROLE_ADMIN']}><AdminDashboardPage /></ProtectedRoute>} />
        <Route path="admin/empresas" element={<ProtectedRoute roles={['ROLE_ADMIN']}><AdminCompaniesPage /></ProtectedRoute>} />
        <Route path="admin/oferentes" element={<ProtectedRoute roles={['ROLE_ADMIN']}><AdminCandidatesPage /></ProtectedRoute>} />
        <Route path="admin/caracteristicas" element={<ProtectedRoute roles={['ROLE_ADMIN']}><AdminFeaturesPage /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
