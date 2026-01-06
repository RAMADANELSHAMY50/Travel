import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { User, LogOut, Globe, Moon, Sun, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Navbar() {
    const { user, logout } = useAuth();
    const { t, i18n } = useTranslation();
    const { isDarkMode, toggleDarkMode } = useTheme();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleLanguage = () => {
        const nextLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(nextLang);
    };

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    Travel<span>Tour</span>
                </Link>

                {/* Desktop Links */}
                <div className="nav-links desktop-only">
                    <Link to="/">{t('nav.home')}</Link>
                    <Link to="/tours">{t('nav.tours')}</Link>

                    <button onClick={toggleDarkMode} className="btn-icon">
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <button onClick={toggleLanguage} className="btn-lang">
                        <Globe size={18} /> {i18n.language === 'en' ? 'العربية' : 'English'}
                    </button>

                    {user ? (
                        <div className="user-nav">
                            <span className="user-name"><User size={18} /> {user.name}</span>
                            <button onClick={logout} className="btn-logout"><LogOut size={18} /> {t('nav.logout')}</button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login">{t('nav.login')}</Link>
                            <Link to="/booking" className="btn btn-primary">{t('nav.book')}</Link>
                        </>
                    )}
                </div>

                {/* Mobile Controls */}
                <div className="mobile-controls mobile-only">
                    <button onClick={toggleDarkMode} className="btn-icon">
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button onClick={toggleMenu} className="btn-icon menu-toggle">
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mobile-menu"
                    >
                        <div className="container">
                            <Link to="/" onClick={toggleMenu}>{t('nav.home')}</Link>
                            <Link to="/tours" onClick={toggleMenu}>{t('nav.tours')}</Link>
                            <button onClick={toggleLanguage} className="btn-lang w-full">
                                <Globe size={18} /> {i18n.language === 'en' ? 'العربية' : 'English'}
                            </button>
                            {user ? (
                                <div className="user-nav-mobile">
                                    <span className="user-name"><User size={18} /> {user.name}</span>
                                    <button onClick={() => { logout(); toggleMenu(); }} className="btn-logout w-full">
                                        <LogOut size={18} /> {t('nav.logout')}
                                    </button>
                                </div>
                            ) : (
                                <div className="auth-links-mobile">
                                    <Link to="/login" onClick={toggleMenu}>{t('nav.login')}</Link>
                                    <Link to="/booking" className="btn btn-primary w-full" onClick={toggleMenu}>{t('nav.book')}</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

export default Navbar;
