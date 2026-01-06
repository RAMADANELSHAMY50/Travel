import { motion } from 'framer-motion';
import {
    Palmtree,
    CalendarCheck,
    DollarSign,
    Clock,
    TrendingUp,
    Users,
    Star
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useTranslation } from 'react-i18next';

function Dashboard() {
    const { stats, bookings, reviews } = useData();
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';

    const statCards = [
        {
            title: isAr ? 'إجمالي الرحلات' : 'Total Tours',
            value: stats.totalTours,
            icon: Palmtree,
            className: 'tours'
        },
        {
            title: isAr ? 'إجمالي الحجوزات' : 'Total Bookings',
            value: stats.totalBookings,
            icon: CalendarCheck,
            className: 'bookings'
        },
        {
            title: isAr ? 'إجمالي الإيرادات' : 'Total Revenue',
            value: `$${stats.totalRevenue.toLocaleString()}`,
            icon: DollarSign,
            className: 'revenue'
        },
        {
            title: isAr ? 'حجوزات معلقة' : 'Pending Bookings',
            value: stats.pendingBookings,
            icon: Clock,
            className: 'pending'
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="dashboard-wrapper"
        >
            <div className="section-title">
                <h1>{isAr ? 'نظرة عامة' : 'Dashboard Overview'}</h1>
                <p>{isAr ? 'مرحبا بك في لوحة الإدارة' : 'Welcome back to your travel platform administration.'}</p>
            </div>

            <div className="stats-grid">
                {statCards.map((stat, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className="stat-card"
                    >
                        <div className={`stat-icon ${stat.className}`}>
                            <stat.icon size={24} />
                        </div>
                        <div className="stat-info">
                            <h3>{stat.title}</h3>
                            <div className="stat-value">{stat.value}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="dashboard-sections">
                <motion.div variants={itemVariants} className="recent-bookings">
                    <div className="section-title">
                        <h3>{isAr ? 'أحدث الحجوزات' : 'Recent Bookings'}</h3>
                        <button className="btn-link">{isAr ? 'عرض الكل' : 'View All'}</button>
                    </div>
                    <div className="admin-table-container">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>{isAr ? 'العميل' : 'Customer'}</th>
                                    <th>{isAr ? 'الرحلة' : 'Tour'}</th>
                                    <th>{isAr ? 'التاريخ' : 'Date'}</th>
                                    <th>{isAr ? 'الحالة' : 'Status'}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.slice(0, 5).map((booking) => (
                                    <tr key={booking.id}>
                                        <td>{booking.customerName}</td>
                                        <td>{booking.tourTitle}</td>
                                        <td>{new Date(booking.bookingDate).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}</td>
                                        <td>
                                            <span className={`badge badge-${booking.status}`}>
                                                {isAr ? booking.status_ar : booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {bookings.length === 0 && (
                                    <tr>
                                        <td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }}>
                                            {isAr ? 'لا توجد حجوزات حتى الآن' : 'No bookings found.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="pending-reviews">
                    <div className="section-title">
                        <h3>{isAr ? 'المراجعات الأخيرة' : 'Recent Reviews'}</h3>
                        <button className="btn-link">{isAr ? 'إدارة' : 'Manage'}</button>
                    </div>
                    <div className="reviews-mini-list">
                        {reviews.slice(0, 4).map((review) => (
                            <div key={review.id} className="review-mini-item">
                                <div className="review-header">
                                    <span className="reviewer-name">{review.userName}</span>
                                    <div className="review-rating text-primary">
                                        <Star size={12} fill="currentColor" />
                                        <span>{review.rating}</span>
                                    </div>
                                </div>
                                <p className="review-excerpt">{review.comment.substring(0, 60)}...</p>
                            </div>
                        ))}
                        {reviews.length === 0 && (
                            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>
                                {isAr ? 'لا توجد مراجعات' : 'No recent reviews.'}
                            </p>
                        )}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

export default Dashboard;
