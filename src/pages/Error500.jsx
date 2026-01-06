import { useTranslation } from 'react-i18next';
import { RefreshCw, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

const Error500 = () => {
    const { t } = useTranslation();

    const handleRefresh = () => {
        window.location.reload();
    };

    return (
        <div className="container" style={{ padding: '8rem 0', textAlign: 'center' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <ShieldAlert size={80} color="var(--accent)" style={{ marginBottom: '1.5rem' }} />
                <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem' }}>500</h1>
                <h2 style={{ marginBottom: '2rem' }}>{t('error.server_error') || "Internal Server Error"}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '500px', margin: '0 auto 3rem' }}>
                    {t('error.server_error_desc') || "Something went wrong on our end. We are working on fixing it. Please try again later."}
                </p>
                <button className="btn btn-primary" onClick={handleRefresh}>
                    <RefreshCw size={18} style={{ marginRight: '0.5rem' }} />
                    {t('common.refresh') || "Refresh Page"}
                </button>
            </motion.div>
        </div>
    );
};

export default Error500;
