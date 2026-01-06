import { Loader2 } from 'lucide-react';
import './LoadingSpinner.css';

const LoadingSpinner = ({ size = 40, color = 'var(--primary)', fullPage = false }) => {
    const spinner = (
        <div className="loading-spinner">
            <Loader2 size={size} color={color} className="animate-spin" />
        </div>
    );

    if (fullPage) {
        return <div className="full-page-loader">{spinner}</div>;
    }

    return spinner;
};

export default LoadingSpinner;
