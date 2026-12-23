import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import HealthProvider from './context/HealthProvider';
import ToastProvider from './context/ToastProvider';
import DashboardPage from './pages/DashboardPage';
import HistoryPage from './pages/HistoryPage';
import LogPage from './pages/LogPage';
import NotFoundPage from './pages/NotFoundPage';
import ProfilePage from './pages/ProfilePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'log', element: <LogPage /> },
      { path: 'history', element: <HistoryPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return (
    <HealthProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </HealthProvider>
  );
}
