import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Palmtree,
    CalendarCheck,
    MessageSquareQuote,
    LogOut,
    Settings,
    ChevronLeft,
    ChevronRight,
    Home
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';

function AdminSidebar() {
    const { logout } = useAuth();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const menuItems = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', label_ar: 'لوحة القيادة' },
        { path: '/admin/tours', icon: Palmtree, label: 'Manage Tours', label_ar: 'إدارة الرحلات' },
        { path: '/admin/bookings', icon: CalendarCheck, label: 'Bookings', label_ar: 'الحجوزات' },
        { path: '/admin/reviews', icon: MessageSquareQuote, label: 'Reviews', label_ar: 'المراجعات' },
    ];

    return (
        <aside className={`admin-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                {!isCollapsed && <span className="logo-text">Travel<span>Admin</span></span>}
                <button
                    className="collapse-btn"
                    onClick={() => setIsCollapsed(!isCollapsed)}
                >
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-group">
                    <p className="group-title">{!isCollapsed && (isAr ? 'القائمة' : 'Main Menu')}</p>
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            <item.icon size={20} />
                            {!isCollapsed && <span>{isAr ? item.label_ar : item.label}</span>}
                        </NavLink>
                    ))}
                </div>

                <div className="nav-group secondary">
                    <p className="group-title">{!isCollapsed && (isAr ? 'روابط سريعة' : 'Quick Links')}</p>
                    <NavLink to="/" className="nav-link">
                        <Home size={20} />
                        {!isCollapsed && <span>{isAr ? 'الرئيسية' : 'View Site'}</span>}
                    </NavLink>
                    <button onClick={handleLogout} className="nav-link logout-btn">
                        <LogOut size={20} />
                        {!isCollapsed && <span>{isAr ? 'تسجيل الخروج' : 'Logout'}</span>}
                    </button>
                </div>
            </nav>
        </aside>
    );
}

export default AdminSidebar;
