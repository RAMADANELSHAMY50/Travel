import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    CheckCircle,
    XCircle,
    Trash2,
    Filter,
    Calendar,
    User,
    DollarSign
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

function BookingsManagement() {
    const { bookings, updateBookingStatus, deleteBooking } = useData();
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [searchTerm, setSearchTerm] = useState('');

    const filteredBookings = bookings.filter(booking =>
        booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.tourTitle.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleStatusUpdate = (id, newStatus) => {
        updateBookingStatus(id, newStatus);
        const statusMsg = newStatus === 'confirmed'
            ? (isAr ? 'تم تأكيد الحجز' : 'Booking confirmed')
            : (isAr ? 'تم إلغاء الحجز' : 'Booking cancelled');
        toast.success(statusMsg);
    };

    const handleDelete = (id) => {
        if (window.confirm(isAr ? 'هل أنت متأكد من حذف هذا الحجز؟' : 'Are you sure you want to delete this booking?')) {
            deleteBooking(id);
            toast.success(isAr ? 'تم حذف الحجز' : 'Booking deleted');
        }
    };

    return (
        <div className="management-page">
            <div className="management-header">
                <div>
                    <h1>{isAr ? 'إدارة الحجوزات' : 'Manage Bookings'}</h1>
                    <p>{isAr ? `إجمالي الحجوزات: ${bookings.length}` : `Total Bookings: ${bookings.length}`}</p>
                </div>
            </div>

            <div className="management-tools">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder={isAr ? 'بحث عن عميل أو رحلة...' : 'Search customer or tour...'}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="btn-secondary">
                    <Filter size={18} /> {isAr ? 'تصفية' : 'Filter'}
                </button>
            </div>

            <div className="admin-table-container card">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>{isAr ? 'العميل' : 'Customer'}</th>
                            <th>{isAr ? 'الرحلة' : 'Tour'}</th>
                            <th>{isAr ? 'التاريخ والضيوف' : 'Date & Guests'}</th>
                            <th>{isAr ? 'الإجمالي' : 'Total'}</th>
                            <th>{isAr ? 'الحالة' : 'Status'}</th>
                            <th>{isAr ? 'الإجراءات' : 'Actions'}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence>
                            {filteredBookings.map((booking) => (
                                <motion.tr
                                    key={booking.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    layout
                                >
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <div className="avatar-mini bg-primary-soft">
                                                <User size={14} className="text-primary" />
                                            </div>
                                            <div>
                                                <div className="font-bold">{booking.customerName}</div>
                                                <div className="text-muted text-xs">{booking.customerEmail}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{booking.tourTitle}</td>
                                    <td>
                                        <div className="text-sm">
                                            <div className="flex items-center gap-1">
                                                <Calendar size={12} className="text-muted" />
                                                {new Date(booking.bookingDate).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}
                                            </div>
                                            <div className="text-muted text-xs">
                                                {booking.guests} {isAr ? 'أشخاص' : 'Guests'}
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="flex items-center font-bold">
                                            <DollarSign size={14} />
                                            {booking.totalPrice}
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge badge-${booking.status}`}>
                                            {isAr ? booking.status_ar : booking.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            {booking.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                                                        className="action-btn edit"
                                                        style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}
                                                        title={isAr ? 'تأكيد' : 'Confirm'}
                                                    >
                                                        <CheckCircle size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                                                        className="action-btn delete"
                                                        title={isAr ? 'إلغاء' : 'Cancel'}
                                                    >
                                                        <XCircle size={16} />
                                                    </button>
                                                </>
                                            )}
                                            <button onClick={() => handleDelete(booking.id)} className="action-btn" title={isAr ? 'حذف السجل' : 'Delete Record'}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                        {filteredBookings.length === 0 && (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem' }}>
                                    <div className="text-muted">
                                        {isAr ? 'لا توجد حجوزات مطابقة للبحث' : 'No bookings matching your search.'}
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default BookingsManagement;
