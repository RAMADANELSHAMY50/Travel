import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Calendar, Star, Clock, Users, CheckCircle, ArrowLeft, ChevronLeft, ChevronRight, MessageSquare, List, ShieldCheck, Map as MapIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import Skeleton from '../components/common/Skeleton';
import MapView from '../components/common/MapView';

function TourDetails() {
    const { id } = useParams();
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { tours } = useData();
    const tour = tours.find(t => t.id === parseInt(id));

    const [isLoading, setIsLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        // Simulate API fetch delay
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1200);
        return () => clearTimeout(timer);
    }, []);

    if (!tour && !isLoading) {
        return (
            <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>
                <h3>{t('common.no_results')}</h3>
                <Link to="/tours" className="btn btn-primary">{t('common.back_to_tours')}</Link>
            </div>
        );
    }

    const title = tour ? (isAr ? tour.title_ar : tour.title) : '';
    const location = tour ? (isAr ? tour.location_ar : tour.location) : '';
    const description = tour ? (isAr ? tour.description_ar : tour.description) : '';
    const durationText = tour ? (isAr ? tour.duration_ar : tour.duration) : '';
    const category = tour ? (isAr ? tour.category_ar : tour.category) : '';
    const tourImages = tour ? (tour.images || [tour.image]) : [];

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % tourImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + tourImages.length) % tourImages.length);
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.1 } }
    };

    const DetailsSkeleton = () => (
        <div className="container" style={{ paddingTop: '2rem' }}>
            <Skeleton width="150px" height="1.5rem" style={{ marginBottom: '2rem' }} />
            <div className="tour-details-grid">
                <div className="tour-main-content">
                    <Skeleton height="450px" borderRadius="12px" style={{ marginBottom: '2rem' }} />
                    <Skeleton width="60%" height="2.5rem" style={{ marginBottom: '2rem' }} />
                    <div className="specs-grid" style={{ marginBottom: '3rem' }}>
                        <Skeleton height="4rem" />
                        <Skeleton height="4rem" />
                        <Skeleton height="4rem" />
                        <Skeleton height="4rem" />
                    </div>
                    <Skeleton height="15rem" style={{ marginBottom: '2rem' }} />
                </div>
                <div className="tour-sidebar">
                    <Skeleton height="350px" borderRadius="12px" />
                </div>
            </div>
        </div>
    );

    if (isLoading) return <DetailsSkeleton />;

    return (
        <div className="tour-details-page">
            {/* Header / Breadcrumb */}
            <div className="container" style={{ paddingTop: '2rem' }}>
                <Link to="/tours" className="btn-back" style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontWeight: '500' }}>
                    <ArrowLeft size={18} /> {t('common.back_to_tours')}
                </Link>
            </div>

            <div className="container">
                <div className="tour-details-grid">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={stagger}
                        className="tour-main-content"
                    >
                        {/* Image Slider */}
                        <motion.div variants={fadeInUp} className="image-slider-container">
                            <div className="slider-main">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={currentImageIndex}
                                        src={tourImages[currentImageIndex]}
                                        alt={title}
                                        className="slider-image"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </AnimatePresence>
                                {tourImages.length > 1 && (
                                    <>
                                        <button className="slider-nav prev" onClick={prevImage}><ChevronLeft /></button>
                                        <button className="slider-nav next" onClick={nextImage}><ChevronRight /></button>
                                    </>
                                )}
                                <div className="image-badge">{category}</div>
                            </div>
                            <div className="slider-thumbnails">
                                {tourImages.map((img, idx) => (
                                    <div
                                        key={idx}
                                        className={`thumb ${idx === currentImageIndex ? 'active' : ''}`}
                                        onClick={() => setCurrentImageIndex(idx)}
                                    >
                                        <img src={img} alt={`${title} ${idx}`} />
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Title & Specs */}
                        <motion.div variants={fadeInUp} className="tour-header-block">
                            <h1>{title}</h1>
                            <div className="specs-grid">
                                <div className="spec-item">
                                    <MapPin size={24} />
                                    <div>
                                        <span>{location}</span>
                                    </div>
                                </div>
                                <div className="spec-item">
                                    <Clock size={24} />
                                    <div>
                                        <span>{durationText} / {tour.nights} {t('details.nights')}</span>
                                    </div>
                                </div>
                                <div className="spec-item">
                                    <Users size={24} />
                                    <div>
                                        <span>{t('details.max_people')}: {tour.maxPeople}</span>
                                    </div>
                                </div>
                                <div className="spec-item">
                                    <Star size={24} color="#fb7185" fill="#fb7185" />
                                    <div>
                                        <span>{tour.rating} (Verified)</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* About */}
                        <motion.section variants={fadeInUp} className="tour-section">
                            <h2 className="section-title"><CheckCircle size={24} /> {t('details.about')}</h2>
                            <p className="description-text">{description}</p>
                        </motion.section>

                        {/* Highlights */}
                        <motion.div variants={fadeInUp} className="detail-section">
                            <h2 className="section-title"><Star size={24} className="icon-title" /> {t('details.highlights')}</h2>
                            <ul className="highlights-list">
                                {(isAr ? tour.highlights_ar : tour.highlights)?.map((item, index) => (
                                    <motion.li
                                        key={index}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <CheckCircle size={18} /> {item}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Itinerary */}
                        <motion.section variants={fadeInUp} className="tour-section">
                            <h2 className="section-title"><List size={24} /> {t('details.itinerary')}</h2>
                            <div className="itinerary-timeline">
                                {tour.itinerary?.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        className="itinerary-item"
                                    >
                                        <div className="day-marker">{t('details.day')} {item.day}</div>
                                        <div className="itinerary-content">
                                            <h3>{isAr ? item.title_ar : item.title}</h3>
                                            <p>{isAr ? item.description_ar : item.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.section>

                        {/* Map & Meeting Points */}
                        {tour.coordinates && (
                            <motion.section variants={fadeInUp} className="tour-section map-section">
                                <h2 className="section-title"><MapIcon size={24} /> {isAr ? "الموقع ونقاط التجمع" : "Location & Meeting Points"}</h2>
                                <div className="location-container">
                                    <MapView center={tour.coordinates} markers={tour.meetingPoints} />

                                    {tour.meetingPoints && tour.meetingPoints.length > 0 && (
                                        <div className="meeting-points-details">
                                            <h4>{isAr ? "تفاصيل نقاط التجمع" : "Meeting Point Details"}</h4>
                                            <div className="meeting-grid">
                                                {tour.meetingPoints.map((point, idx) => (
                                                    <div key={idx} className="meeting-card-v2">
                                                        <MapPin size={18} className="icon" />
                                                        <div className="info">
                                                            <strong>{isAr ? point.name_ar : point.name}</strong>
                                                            <span>{point.time}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.section>
                        )}

                        {/* Reviews */}
                        <motion.section variants={fadeInUp} className="tour-section">
                            <h2 className="section-title"><MessageSquare size={24} /> {t('details.reviews')}</h2>
                            <div className="reviews-list">
                                {tour.reviews?.map((review, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        className="review-card"
                                    >
                                        <div className="review-top">
                                            <strong>{review.user}</strong>
                                            <div className="stars">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} fill={i < Math.floor(review.rating) ? "#fb7185" : "none"} color="#fb7185" />
                                                ))}
                                                <span>{review.rating}</span>
                                            </div>
                                        </div>
                                        <p>{review.comment}</p>
                                        <span className="review-date">{review.date}</span>
                                    </motion.div>
                                ))}
                                {(!tour.reviews || tour.reviews.length === 0) && (
                                    <p style={{ color: 'var(--text-muted)' }}>No reviews yet for this tour.</p>
                                )}
                            </div>
                        </motion.section>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="tour-sidebar"
                    >
                        <div className="booking-card-sticky">
                            <div className="price-tag">
                                <span className="label">From</span>
                                <span className="amount">${tour.price}</span>
                                <span className="per">/person</span>
                            </div>
                            <div className="sidebar-info">
                                <div className="info-item">
                                    <Calendar size={20} />
                                    <div>
                                        <strong>Best Time to Visit</strong>
                                        <p>May - September</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <ShieldCheck size={20} />
                                    <div>
                                        <strong>Booking Security</strong>
                                        <p>Secure SSL encrypted booking</p>
                                    </div>
                                </div>
                            </div>
                            <Link to={`/booking?tourId=${tour.id}`} className="btn btn-primary btn-block">
                                {t('details.book_now')}
                            </Link>
                            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                                {t('details.no_card')}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default TourDetails;
