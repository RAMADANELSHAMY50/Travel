import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Calendar, Star, ArrowRight, ShieldCheck, Globe, Clock, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import heroImg from '../assets/images/hero.png';

function Home() {
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const { tours } = useData();

    // Get 3 featured tours
    const featuredTours = tours.slice(0, 3);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="hero-content"
                >
                    <h1>{t('hero.title')}</h1>
                    <p>{t('hero.subtitle')}</p>
                    <div className="hero-btns">
                        <Link to="/tours" className="btn btn-primary">
                            {t('hero.explore')} <ArrowRight size={20} />
                        </Link>
                        <Link to="/booking" className="btn btn-outline hero-custom-btn">
                            {t('hero.custom')}
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Featured Tours */}
            <section className="container featured-section">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-header"
                >
                    <h2>{t('home.trending_title')}</h2>
                    <p>{t('home.trending_subtitle')}</p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="tours-grid"
                >
                    {featuredTours.map((tour) => (
                        <motion.div key={tour.id} variants={itemVariants} className="tour-card">
                            <div className="tour-image-container">
                                <img src={tour.image} alt={isAr ? tour.title_ar : tour.title} className="tour-image" />
                                <span className="tour-badge">{isAr ? tour.category_ar : tour.category}</span>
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
                                    <Link to={`/ tours / ${tour.id} `} className="btn-details">
                                        {t('common.view_details')} <ArrowRight size={16} className="arrow-icon" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="center-btn"
                >
                    <Link to="/tours" className="btn btn-outline">{t('hero.explore')}</Link>
                </motion.div>
            </section>

            {/* Why Choose Us */}
            <section className="why-us-section">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-header"
                    >
                        <h2>{t('home.why_title')}</h2>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="features-grid"
                    >
                        <motion.div variants={itemVariants} className="feature-card">
                            <div className="feature-icon primary">
                                <Star size={30} />
                            </div>
                            <h3>{t('home.feature_1_title')}</h3>
                            <p>{t('home.feature_1_desc')}</p>
                        </motion.div>
                        <motion.div variants={itemVariants} className="feature-card">
                            <div className="feature-icon secondary">
                                <MapPin size={30} />
                            </div>
                            <h3>{t('home.feature_2_title')}</h3>
                            <p>{t('home.feature_2_desc')}</p>
                        </motion.div>
                        <motion.div variants={itemVariants} className="feature-card">
                            <div className="feature-icon accent">
                                <Calendar size={30} />
                            </div>
                            <h3>{t('home.feature_3_title')}</h3>
                            <p>{t('home.feature_3_desc')}</p>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

export default Home;
