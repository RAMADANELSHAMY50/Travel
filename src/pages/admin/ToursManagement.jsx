import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    Edit2,
    Trash2,
    Filter,
    MoreVertical,
    ExternalLink
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

function ToursManagement() {
    const { tours, deleteTour } = useData();
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTours = tours.filter(tour =>
        (isAr ? tour.title_ar : tour.title).toLowerCase().includes(searchTerm.toLowerCase()) ||
        (isAr ? tour.location_ar : tour.location).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = (id) => {
        if (window.confirm(isAr ? 'هل أنت متأكد من حذف هذه الرحلة؟' : 'Are you sure you want to delete this tour?')) {
            deleteTour(id);
            toast.success(isAr ? 'تم حذف الرحلة بنجاح' : 'Tour deleted successfully');
        }
    };

    return (
        <div className="management-page">
            <div className="management-header">
                <div>
                    <h1>{isAr ? 'إدارة الرحلات' : 'Manage Tours'}</h1>
                    <p>{isAr ? `إجمالي الرحلات: ${tours.length}` : `Total Tours: ${tours.length}`}</p>
                </div>
                <Link to="/admin/tours/new" className="btn btn-primary">
                    <Plus size={18} /> {isAr ? 'إضافة رحلة جديدة' : 'Add New Tour'}
                </Link>
            </div>

            <div className="management-tools">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder={isAr ? 'بحث عن رحلة...' : 'Search tours...'}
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
                            <th>{isAr ? 'الرحلة' : 'Tour'}</th>
                            <th>{isAr ? 'الفئة' : 'Category'}</th>
                            <th>{isAr ? 'السعر' : 'Price'}</th>
                            <th>{isAr ? 'التقييم' : 'Rating'}</th>
                            <th>{isAr ? 'الإجراءات' : 'Actions'}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <AnimatePresence>
                            {filteredTours.map((tour) => (
                                <motion.tr
                                    key={tour.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    layout
                                >
                                    <td>
                                        <div className="table-tour-info">
                                            <img src={tour.image} alt="" className="table-thumb" />
                                            <div>
                                                <div className="font-bold">{isAr ? tour.title_ar : tour.title}</div>
                                                <div className="text-muted text-xs">{isAr ? tour.location_ar : tour.location}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{isAr ? tour.category_ar : tour.category}</td>
                                    <td><span className="font-bold">${tour.price}</span></td>
                                    <td>
                                        <div className="flex items-center gap-1">
                                            <Star size={14} className="text-primary fill-primary" />
                                            {tour.rating}
                                        </div>
                                    </td>
                                    <td>
                                        <div className="table-actions">
                                            <Link to={`/admin/tours/edit/${tour.id}`} className="action-btn edit" title={isAr ? 'تعديل' : 'Edit'}>
                                                <Edit2 size={16} />
                                            </Link>
                                            <button onClick={() => handleDelete(tour.id)} className="action-btn delete" title={isAr ? 'حذف' : 'Delete'}>
                                                <Trash2 size={16} />
                                            </button>
                                            <Link to={`/tours/${tour.id}`} target="_blank" className="action-btn view" title={isAr ? 'عرض' : 'View'}>
                                                <ExternalLink size={16} />
                                            </Link>
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// Minimal Star icon if not imported correctly
function Star({ size, className }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    );
}

export default ToursManagement;
