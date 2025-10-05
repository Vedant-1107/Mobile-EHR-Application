import { Routes, Route } from 'react-router-dom';

// Components
import Sidebar from './components/SideBar';
import TopNav from './components/TopNav';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Overview from './pages/Overview';
import Children from './pages/Children';
import Coverage from './pages/Coverage';
import Alerts from './pages/Alerts';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

// Main App
export default function App() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopNav />
        <main className="p-6">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/children" element={<Children />} />
            <Route path="/coverage" element={<Coverage />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/"
              element={<ProtectedRoute>
                <Overview />
              </ProtectedRoute>}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}