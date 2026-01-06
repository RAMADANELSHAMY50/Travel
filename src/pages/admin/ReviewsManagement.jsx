import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    Star,
    Trash2,
    CheckCircle,
    XCircle,
    MessageSquare,
    User,
    Clock
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

function ReviewsManagement() {
    const { reviews, updateReviewStatus, deleteReview } = useData();
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const [searchTerm, setSearchTerm] = useState('');

    const filteredReviews = reviews.filter(review =>
        review.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        review.tourTitle.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleStatusUpdate = (id, newStatus) => {
        updateReviewStatus(id, newStatus);
        const statusMsg = newStatus === 'approved'
            ? (isAr ? 'تمت الموافقة على المراجعة' : 'Review approved')
            : (isAr ? 'تم رفض المراجعة' : 'Review rejected');
        toast.success(statusMsg);
    };

    const handleDelete = (id) => {
        if (window.confirm(isAr ? 'هل أنت متأكد من حذف هذه المراجعة؟' : 'Are you sure you want to delete this review?')) {
            deleteReview(id);
            toast.success(isAr ? 'تم حذف المراجعة' : 'Review deleted');
        }
    };

    return (
        <div className="management-page">
            <div className="management-header">
                <div>
                    <h1>{isAr ? 'إدارة المراجعات' : 'Manage Reviews'}</h1>
                    <p>{isAr ? `إجمالي المراجعات: ${reviews.length}` : `Total Reviews: ${reviews.length}`}</p>
                </div>
            </div>

            <div className="management-tools">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder={isAr ? 'بحث في المراجعات...' : 'Search reviews...'}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="reviews-grid">
                <AnimatePresence>
                    {filteredReviews.map((review) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="card review-card-admin"
                            style={{ padding: '1.5rem' }}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="avatar-mini bg-primary-soft">
                                        <User size={16} className="text-primary" />
                                    </div>
                                    <div>
                                        <div className="font-bold">{review.userName}</div>
                                        <div className="flex items-center gap-1 text-xs text-muted">
                                            <Clock size={12} />
                                            {new Date(review.date).toLocaleDateString(isAr ? 'ar-EG' : 'en-US')}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-primary">
                                    <Star size={14} fill="currentColor" />
                                    <span className="font-bold">{review.rating}</span>
                                </div>
                            </div>

                            <div className="review-context mb-3 p-2 bg-soft rounded text-sm">
                                <span className="text-muted">{isAr ? 'بخصوص: ' : 'On: '}</span>
                                <span className="font-semibold">{review.tourTitle}</span>
                            </div>

                            <p className="review-comment text-sm mb-4 italic">"{review.comment}"</p>

                            <div className="review-footer flex justify-between items-center pt-4 border-top">
                                <span className={`badge badge-${review.status}`}>
                                    {isAr ? review.status_ar : review.status}
                                </span>
                                <div className="table-actions">
                                    {review.status === 'pending' && (
                                        <>
                                            <button
                                                onClick={() => handleStatusUpdate(review.id, 'approved')}
                                                className="action-btn edit"
                                                style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}
                                                title={isAr ? 'موافقة' : 'Approve'}
                                            >
                                                <CheckCircle size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(review.id, 'rejected')}
                                                className="action-btn delete"
                                                title={isAr ? 'رفض' : 'Reject'}
                                            >
                                                <XCircle size={16} />
                                            </button>
                                        </>
                                    )}
                                    <button onClick={() => handleDelete(review.id)} className="action-btn" title={isAr ? 'حذف' : 'Delete'}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {filteredReviews.length === 0 && (
                <div className="card p-12 text-center text-muted">
                    <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
                    <p>{isAr ? 'لا توجد مراجعات مطابقة' : 'No reviews found matching your search.'}</p>
                </div>
            )}
        </div>
    );
}

export default ReviewsManagement;
