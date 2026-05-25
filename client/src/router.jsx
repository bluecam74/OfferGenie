import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/Login/LoginPage';
import Dashboard from './pages/Dashboard/Dashboard';
import WizardPage from './pages/Wizard/WizardPage';
import NotFound from './pages/404/NotFound';

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  {
    element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Dashboard /> },
      { path: '/dashboard', element: <Dashboard /> },
      { path: '/wizard/:id', element: <WizardPage /> },
    ],
  },
  { path: '*', element: <NotFound /> },
]);

export default router;
