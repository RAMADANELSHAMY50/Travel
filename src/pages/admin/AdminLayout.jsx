import { Outlet, Navigate } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';

function AdminLayout() {
    const { user } = useAuth();
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';

    // Simplified mock admin check - assume any logged in user can access for this demo, 
    // or specific logic if user.email === 'admin@travel.com'
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className={`admin-layout ${isAr ? 'rtl' : 'ltr'}`}>
            <AdminSidebar />
            <main className="admin-main">
                <header className="admin-topbar">
                    <div className="topbar-left">
                        <h2>{isAr ? 'لوحة الإدارة' : 'Admin Panel'}</h2>
                    </div>
                    <div className="topbar-right">
                        <div className="admin-profile">
                            <div className="admin-info">
                                <span className="admin-name">{user.name}</span>
                                <span className="admin-role">{isAr ? 'مسؤول' : 'Administrator'}</span>
                            </div>
                            <img
                                src={`https://ui-avatars.com/api/?name=${user.name}&background=fb7185&color=fff`}
                                alt="Admin Avatar"
                                className="admin-avatar"
                            />
                        </div>
                    </div>
                </header>
                <div className="admin-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}

export default AdminLayout;
