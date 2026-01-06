import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Home from './pages/Home';
import Tours from './pages/Tours';
import TourDetails from './pages/TourDetails';
import Booking from './pages/Booking';
import Login from './pages/Login';
import Register from './pages/Register';
import Error404 from './pages/Error404';
import ErrorBoundary from './components/common/ErrorBoundary';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import ToursManagement from './pages/admin/ToursManagement';
import TourForm from './pages/admin/TourForm';
import BookingsManagement from './pages/admin/BookingsManagement';
import ReviewsManagement from './pages/admin/ReviewsManagement';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import './index.css';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <ErrorBoundary>
      <DataProvider>
        <ThemeProvider>
          <AuthProvider>
            <Router>
              <Toaster
                position="top-center"
                reverseOrder={false}
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: 'var(--surface)',
                    color: 'var(--text-main)',
                    border: '1px solid var(--border)',
                  },
                }}
              />
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="tours" element={<Tours />} />
                  <Route path="tours/:id" element={<TourDetails />} />
                  <Route path="booking" element={<Booking />} />
                  <Route path="login" element={<Login />} />
                  <Route path="register" element={<Register />} />
                  <Route path="*" element={<Error404 />} />
                </Route>

                {/* Admin Routes */}
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="tours" element={<ToursManagement />} />
                  <Route path="tours/new" element={<TourForm />} />
                  <Route path="tours/edit/:id" element={<TourForm />} />
                  <Route path="bookings" element={<BookingsManagement />} />
                  <Route path="reviews" element={<ReviewsManagement />} />
                </Route>
              </Routes>
            </Router>
          </AuthProvider>
        </ThemeProvider>
      </DataProvider>
    </ErrorBoundary>
  );
}

export default App;
