import { Outlet, ScrollRestoration } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function AppLayout() {
  return (
    <div className="app">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Sidebar />
      <main id="main-content" className="main" tabIndex={-1}>
        <div className="container">
          <Outlet />
        </div>
      </main>
      <ScrollRestoration />
    </div>
  );
}
