import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Calendar, Star, Search, SortAsc, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import Skeleton from '../components/common/Skeleton';

function Tours() {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { tours } = useData();

    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [priceFilter, setPriceFilter] = useState(5000);
    const [ratingFilter, setRatingFilter] = useState(0);
    const [countryFilter, setCountryFilter] = useState('All');
    const [sortBy, setSortBy] = useState('default');

    useEffect(() => {
        // Simulate API fetch delay
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    // Get unique countries for the filter
    const countries = useMemo(() => {
        const uniqueCountries = new Set(tours.map(t => t.location));
        return ['All', ...Array.from(uniqueCountries)];
    }, [tours]);

    const categories = [
        { value: 'All', label: t('categories.all') },
        { value: 'Adventures', label: t('categories.adventures') },
        { value: 'Beaches', label: t('categories.beaches') },
        { value: 'Family', label: t('categories.family') },
        { value: 'Honeymoon', label: t('categories.honeymoon') }
    ];

    const filteredAndSortedTours = useMemo(() => {
        let result = tours.filter(tour => {
            const title = (isAr ? tour.title_ar : tour.title).toLowerCase();
            const location = (isAr ? tour.location_ar : tour.location).toLowerCase();
            const search = searchTerm.toLowerCase();

            const matchesSearch = title.includes(search) || location.includes(search);
            const matchesCategory = categoryFilter === 'All' || tour.category === categoryFilter;
            const matchesPrice = tour.price <= priceFilter;
            const matchesRating = tour.rating >= ratingFilter;
            const matchesCountry = countryFilter === 'All' || tour.location === countryFilter;

            return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesCountry;
        });

        if (sortBy === 'cheapest') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'high_rated') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [tours, searchTerm, categoryFilter, priceFilter, ratingFilter, countryFilter, sortBy, isAr]);

    const resetFilters = () => {
        setSearchTerm('');
        setCategoryFilter('All');
        setPriceFilter(5000);
        setRatingFilter(0);
        setCountryFilter('All');
        setSortBy('default');
    };

    const TourSkeleton = () => (
        <div className="tour-card">
            <Skeleton height="200px" borderRadius="12px 12px 0 0" />
            <div className="tour-info" style={{ padding: '1.5rem' }}>
                <Skeleton width="40%" height="0.8rem" style={{ marginBottom: '1rem' }} />
                <Skeleton width="80%" height="1.2rem" style={{ marginBottom: '1rem' }} />
                <Skeleton width="60%" height="0.8rem" style={{ marginBottom: '1.5rem' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Skeleton width="30%" height="1.5rem" />
                    <Skeleton width="30%" height="1.5rem" />
                </div>
            </div>
        </div>
    );

    return (
        <div className="container" style={{ padding: '3rem 0' }}>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="section-header"
            >
                <h1>{t('nav.tours')}</h1>
                <p>{t('hero.subtitle')}</p>
            </motion.div>

            {/* Advanced Search & Filter Bar */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="advanced-filters-container"
            >
                <div className="search-bar-main">
                    <div className="search-box">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder={t('common.search')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="sort-group">
                        <SortAsc size={20} />
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="default">{t('common.sort_by')}</option>
                            <option value="cheapest">{t('common.cheapest')}</option>
                            <option value="high_rated">{t('common.high_rated')}</option>
                        </select>
                    </div>
                </div>

                <div className="filters-grid">
                    <div className="filter-item">
                        <label>{t('common.category')}</label>
                        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                            {categories.map(cat => (
                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-item">
                        <label>{t('common.country')}</label>
                        <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)}>
                            {countries.map(c => (
                                <option key={c} value={c}>{c === 'All' ? t('common.all_countries') : c}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-item">
                        <label>{t('tour_meta.rating')}</label>
                        <select value={ratingFilter} onChange={(e) => setRatingFilter(parseFloat(e.target.value))}>
                            <option value="0">{t('common.all_ratings')}</option>
                            <option value="4">{t('common.min_rating', { count: 4 })}</option>
                            <option value="4.5">{t('common.min_rating', { count: 4.5 })}</option>
                            <option value="4.8">{t('common.min_rating', { count: 4.8 })}</option>
                        </select>
                    </div>

                    <div className="filter-item price-slider">
                        <div className="price-labels">
                            <label>{t('common.max_price')}</label>
                            <strong>${priceFilter}</strong>
                        </div>
                        <input
                            type="range"
                            min="1000"
                            max="5000"
                            step="100"
                            value={priceFilter}
                            onChange={(e) => setPriceFilter(parseInt(e.target.value))}
                        />
                    </div>
                </div>
            </motion.div>

            {/* Results Header */}
            <div className="results-header">
                <p>{t('common.showing', { count: filteredAndSortedTours.length })}</p>
                {(searchTerm || categoryFilter !== 'All' || countryFilter !== 'All' || ratingFilter !== 0 || priceFilter !== 5000) && (
                    <button className="reset-link" onClick={resetFilters}>{t('common.reset')}</button>
                )}
            </div>

            {/* Tours Grid */}
            <motion.div layout className="tours-grid">
                <AnimatePresence mode="popLayout">
                    {isLoading ? (
                        // Show 6 skeleton cards while loading
                        Array.from({ length: 6 }).map((_, i) => (
                            <motion.div
                                key={`skeleton-${i}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <TourSkeleton />
                            </motion.div>
                        ))
                    ) : (
                        filteredAndSortedTours.map((tour) => (
                            <motion.div
                                layout
                                key={tour.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="tour-card"
                            >
                                <div className="tour-image-container">
                                    <img src={tour.image} alt={isAr ? tour.title_ar : tour.title} className="tour-image" />
                                    <span className="tour-badge">
                                        {isAr ? tour.category_ar : tour.category}
                                    </span>
                                </div>
                                <div className="tour-info">
                                    <div className="tour-location">
                                        <MapPin size={14} /> {isAr ? tour.location_ar : tour.location}
                                    </div>
                                    <h3>{isAr ? tour.title_ar : tour.title}</h3>
                                    <div className="tour-meta">
                                        <div className="meta-item">
                                            <Calendar size={14} /> {isAr ? tour.duration_ar : tour.duration}
                                        </div>
                                        <div className="meta-item">
                                            <Star size={14} fill="#fb7185" color="#fb7185" /> {tour.rating}
                                        </div>
                                    </div>
                                    <div className="tour-footer">
                                        <span className="tour-card-price">${tour.price}</span>
                                        <Link to={`/tours/${tour.id}`} className="btn-details">
                                            {t('common.view_details')} <ArrowRight size={16} className="arrow-icon" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </motion.div>

            {!isLoading && filteredAndSortedTours.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="empty-results"
                >
                    <Search size={48} />
                    <h3>{t('common.no_results')}</h3>
                    <p>Try adjusting your search or filters to find what you're looking for.</p>
                    <button className="btn btn-primary" onClick={resetFilters}>
                        {t('common.reset')}
                    </button>
                </motion.div>
            )}
        </div>
    );
}

export default Tours;
