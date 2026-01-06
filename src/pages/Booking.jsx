import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { toursData } from '../services/toursData';
import { CheckCircle, Info, User, Mail, Phone, Calendar as CalendarIcon, Users, CreditCard, Wallet, ShieldCheck, ReceiptText, Loader2 } from 'lucide-react';

function Booking() {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const location = useLocation();

    const queryParams = new URLSearchParams(location.search);
    const initialTourId = queryParams.get('tourId') || '';

    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('later');

    const [formData, setFormData] = useState({
        tourId: initialTourId,
        fullName: '',
        email: '',
        phone: '',
        date: '',
        travelers: '1',
        message: '',
        cardName: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const [errors, setErrors] = useState({});

    const selectedTour = useMemo(() => {
        return toursData.find(t => t.id === parseInt(formData.tourId));
    }, [formData.tourId]);

    const totalPrice = useMemo(() => {
        if (!selectedTour) return 0;
        return selectedTour.price * parseInt(formData.travelers || 1);
    }, [selectedTour, formData.travelers]);

    const validate = () => {
        const newErrors = {};
        if (!formData.tourId) newErrors.tourId = t('booking.choose_tour');
        if (!formData.fullName.trim()) newErrors.fullName = t('auth.name_required');
        if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = t('auth.email_invalid');
        if (!formData.phone.trim()) newErrors.phone = t('booking.phone_required') || 'Phone is required';
        if (!formData.date) newErrors.date = t('booking.date_required') || 'Date is required';

        if (paymentMethod === 'now') {
            if (!formData.cardName.trim()) newErrors.cardName = 'Required';
            if (!formData.cardNumber.match(/^\d{16}$/)) newErrors.cardNumber = '16 digits required';
            if (!formData.expiry.match(/^(0[1-9]|1[0-2])\/\d{2}$/)) newErrors.expiry = 'MM/YY required';
            if (!formData.cvv.match(/^\d{3}$/)) newErrors.cvv = '3 digits';
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            toast.error(t('booking.fix_errors') || 'Please fix the errors in the form');
            return;
        }

        setLoading(true);

        // Simulate real API call with toast.promise
        await toast.promise(
            new Promise(resolve => setTimeout(resolve, 2000)),
            {
                loading: t('booking.processing') || 'Processing your booking...',
                success: t('booking.success_toast') || 'Booking confirmed!',
                error: t('booking.error_toast') || 'Could not place booking.',
            }
        );

        setLoading(false);
        setSubmitted(true);
        window.scrollTo(0, 0);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    if (submitted) {
        return (
            <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="success-card"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 10, stiffness: 100, delay: 0.2 }}
                    >
                        <CheckCircle size={80} color="#10b981" />
                    </motion.div>
                    <h1>{t('booking.confirmed')}</h1>
                    <p>{t('booking.thanks', { title: selectedTour ? (isAr ? selectedTour.title_ar : selectedTour.title) : '' })}</p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="booking-summary-final"
                    >
                        <h3>{t('booking.booking_summary_title') || 'Booking Summary'}: #TT-{Math.floor(Math.random() * 90000) + 10000}</h3>
                        <div className="summary-details">
                            <div className="summary-row"><span>{t('auth.full_name')}</span> <span>{formData.fullName}</span></div>
                            <div className="summary-row"><span>{t('booking.date')}</span> <span>{formData.date}</span></div>
                            <div className="summary-row"><span>{t('booking.travelers')}</span> <span>{formData.travelers}</span></div>
                            <div className="summary-row"><span>{t('booking.total_price')}</span> <span className="final-price">${totalPrice}</span></div>
                            <div className="summary-row">
                                <span>{t('booking.pay_option')}</span>
                                <span>{paymentMethod === 'now' ? <span className="status-paid">{t('booking.paid')}</span> : <span className="status-pending">{t('booking.pay_at_dest')}</span>}</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary"
                        onClick={() => window.location.href = '/'}
                    >
                        {t('common.back_to_home') || 'Return Home'}
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="container" style={{ padding: '4rem 0' }}>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="section-header"
                style={{ marginBottom: '3rem' }}
            >
                <h1>{t('booking.title')}</h1>
                <p>{t('booking.subtitle')}</p>
            </motion.div>

            <div className="booking-layout-grid">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="booking-form-main"
                >
                    <form onSubmit={handleSubmit} className="booking-form-v2">
                        {/* Step 1: Tour & Date */}
                        <motion.div variants={itemVariants} className="form-card">
                            <div className="card-header">
                                <CalendarIcon size={20} />
                                <h3>{t('booking.step_1') || 'Trip Details'}</h3>
                            </div>
                            <div className="form-content-grid">
                                <div className="input-group full">
                                    <label>{t('booking.choose_tour')} *</label>
                                    <select name="tourId" value={formData.tourId} onChange={handleChange} className={errors.tourId ? 'error' : ''}>
                                        <option value="">-- {t('booking.choose_tour')} --</option>
                                        {toursData.map(tour => (
                                            <option key={tour.id} value={tour.id}>{isAr ? tour.title_ar : tour.title} (${tour.price})</option>
                                        ))}
                                    </select>
                                    {errors.tourId && <span className="error-text">{errors.tourId}</span>}
                                </div>
                                <div className="input-group">
                                    <label>{t('booking.date')} *</label>
                                    <input type="date" name="date" value={formData.date} onChange={handleChange} className={errors.date ? 'error' : ''} />
                                    {errors.date && <span className="error-text">{errors.date}</span>}
                                </div>
                                <div className="input-group">
                                    <label>{t('booking.travelers')} *</label>
                                    <div className="counter-input">
                                        <Users size={18} className="icon" />
                                        <select name="travelers" value={formData.travelers} onChange={handleChange}>
                                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                                <option key={num} value={num}>{num} {num === 1 ? (isAr ? 'مسافر' : 'Traveler') : (isAr ? 'مسافرين' : 'Travelers')}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Step 2: Personal Info */}
                        <motion.div variants={itemVariants} className="form-card">
                            <div className="card-header">
                                <User size={20} />
                                <h3>{t('booking.step_2') || 'Personal Information'}</h3>
                            </div>
                            <div className="form-content-grid">
                                <div className="input-group full">
                                    <label>{t('auth.full_name')} *</label>
                                    <div className="input-with-icon">
                                        <User size={18} className="icon" />
                                        <input type="text" name="fullName" placeholder="John Doe" value={formData.fullName} onChange={handleChange} className={errors.fullName ? 'error' : ''} />
                                    </div>
                                    {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                                </div>
                                <div className="input-group full">
                                    <label>{t('auth.email')} *</label>
                                    <div className="input-with-icon">
                                        <Mail size={18} className="icon" />
                                        <input type="email" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} className={errors.email ? 'error' : ''} />
                                    </div>
                                    {errors.email && <span className="error-text">{errors.email}</span>}
                                </div>
                                <div className="input-group full">
                                    <label>{t('booking.phone')} *</label>
                                    <div className="input-with-icon">
                                        <Phone size={18} className="icon" />
                                        <input type="tel" name="phone" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} className={errors.phone ? 'error' : ''} />
                                    </div>
                                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                                </div>
                            </div>
                        </motion.div>

                        {/* Step 3: Payment */}
                        <motion.div variants={itemVariants} className="form-card">
                            <div className="card-header">
                                <ShieldCheck size={20} />
                                <h3>{t('booking.step_3') || 'Payment Method'}</h3>
                            </div>
                            <div className="payment-options-v2">
                                <label className={`payment-label ${paymentMethod === 'later' ? 'selected' : ''}`}>
                                    <input type="radio" name="paymentOption" value="later" checked={paymentMethod === 'later'} onChange={() => setPaymentMethod('later')} />
                                    <Wallet className="icon" />
                                    <div className="text">
                                        <strong>{t('booking.pay_later')}</strong>
                                        <span>{t('booking.pay_at_dest')}</span>
                                    </div>
                                </label>
                                <label className={`payment-label ${paymentMethod === 'now' ? 'selected' : ''}`}>
                                    <input type="radio" name="paymentOption" value="now" checked={paymentMethod === 'now'} onChange={() => setPaymentMethod('now')} />
                                    <CreditCard className="icon" />
                                    <div className="text">
                                        <strong>{t('booking.pay_now')}</strong>
                                        <span>{t('booking.secure_online')}</span>
                                    </div>
                                </label>
                            </div>

                            <AnimatePresence>
                                {paymentMethod === 'now' && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="cc-form"
                                    >
                                        <div className="card-inputs">
                                            <div className="input-group full">
                                                <input type="text" name="cardName" placeholder="Cardholder Name" value={formData.cardName} onChange={handleChange} />
                                            </div>
                                            <div className="input-group full">
                                                <div className="input-with-icon">
                                                    <Lock size={16} className="icon" />
                                                    <input type="text" name="cardNumber" placeholder="1234 5678 9012 3456" maxLength="16" value={formData.cardNumber} onChange={handleChange} />
                                                </div>
                                            </div>
                                            <div className="input-flex">
                                                <input type="text" name="expiry" placeholder="MM/YY" maxLength="5" value={formData.expiry} onChange={handleChange} />
                                                <input type="text" name="cvv" placeholder="CVV" maxLength="3" value={formData.cvv} onChange={handleChange} />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </form>
                </motion.div>

                {/* Sidebar Summary */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="booking-sidebar-summary"
                >
                    <div className="summary-card-v2 sticky-sidebar">
                        <div className="summary-header">
                            <ReceiptText size={20} />
                            <h3>{t('booking.price_summary')}</h3>
                        </div>
                        <div className="summary-body">
                            {selectedTour ? (
                                <>
                                    <div className="tour-mini-info">
                                        <img src={selectedTour.image} alt="" />
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                                <h4>{isAr ? selectedTour.title_ar : selectedTour.title}</h4>
                                                <Link to={`/tours/${selectedTour.id}`} className="view-link-mini" title={t('common.view_details')}>
                                                    <Info size={16} />
                                                </Link>
                                            </div>
                                            <p>{isAr ? selectedTour.location_ar : selectedTour.location}</p>
                                        </div>
                                    </div>
                                    <div className="summary-calc">
                                        <div className="calc-row">
                                            <span>${selectedTour.price} x {formData.travelers} {t('booking.travelers')}</span>
                                            <span>${totalPrice}</span>
                                        </div>
                                        <div className="calc-row tax">
                                            <span>{t('booking.taxes') || 'Taxes & Fees'}</span>
                                            <span>$0.00</span>
                                        </div>
                                        <hr />
                                        <div className="total-row">
                                            <span>{t('booking.total_price')}</span>
                                            <span className="price">${totalPrice}</span>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="no-tour-selected">
                                    <Info size={32} />
                                    <p>{t('booking.choose_tour_hint') || 'Select a tour to see price summary'}</p>
                                </div>
                            )}
                        </div>
                        <div className="summary-footer">
                            <button
                                type="submit"
                                className="btn btn-primary btn-block"
                                disabled={loading}
                                onClick={handleSubmit}
                            >
                                {loading && <Loader2 className="spinner" size={18} />}
                                {!loading && (paymentMethod === 'now' ? (t('booking.pay_and_book') || 'Pay & Book Now') : (t('booking.confirm_booking') || 'Confirm Booking'))}
                            </button>
                            <p className="secure-hint"><ShieldCheck size={14} /> 100% Secure Transaction</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default Booking;
