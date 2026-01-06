import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

const Error404 = () => {
    const { t } = useTranslation();

    return (
        <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <AlertTriangle size={80} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
                <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1rem' }}>404</h1>
                <h2 style={{ marginBottom: '2rem' }}>{t('error.not_found') || "Oops! Page Not Found"}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
                    {t('error.not_found_desc') || "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."}
                </p>
                <Link to="/" className="btn btn-primary">
                    <Home size={18} style={{ marginRight: '0.5rem' }} />
                    {t('common.back_to_home')}
                </Link>
            </motion.div>
        </div>
    );
};

export default Error404;
