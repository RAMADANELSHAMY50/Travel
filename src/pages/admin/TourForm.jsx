import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, X, Image as ImageIcon, Plus, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';

const INITIAL_TOUR = {
    title: '',
    title_ar: '',
    location: '',
    location_ar: '',
    category: 'Adventures',
    category_ar: 'مغامرات',
    price: 0,
    duration: '',
    duration_ar: '',
    rating: 4.5,
    description: '',
    description_ar: '',
    highlights: [],
    highlights_ar: [],
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80',
};

function TourForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { tours, addTour, updateTour } = useData();
    const { t, i18n } = useTranslation();
    const isAr = i18n.language === 'ar';
    const isEdit = Boolean(id);

    const [formData, setFormData] = useState(INITIAL_TOUR);
    const [newHighlight, setNewHighlight] = useState('');
    const [newHighlightAr, setNewHighlightAr] = useState('');

    useEffect(() => {
        if (isEdit) {
            const tour = tours.find(t => t.id === parseInt(id));
            if (tour) {
                setFormData(tour);
            } else {
                toast.error(isAr ? 'الرحلة غير موجودة' : 'Tour not found');
                navigate('/admin/tours');
            }
        }
    }, [id, isEdit, tours, navigate, isAr]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) : value
        }));
    };

    const addHighlight = () => {
        if (newHighlight.trim() && newHighlightAr.trim()) {
            setFormData(prev => ({
                ...prev,
                highlights: [...prev.highlights, newHighlight.trim()],
                highlights_ar: [...prev.highlights_ar, newHighlightAr.trim()]
            }));
            setNewHighlight('');
            setNewHighlightAr('');
        }
    };

    const removeHighlight = (index) => {
        setFormData(prev => ({
            ...prev,
            highlights: prev.highlights.filter((_, i) => i !== index),
            highlights_ar: prev.highlights_ar.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (isEdit) {
            updateTour(formData);
            toast.success(isAr ? 'تم تحديث الرحلة بنجاح' : 'Tour updated successfully');
        } else {
            addTour(formData);
            toast.success(isAr ? 'تم إضافة الرحلة بنجاح' : 'Tour added successfully');
        }

        navigate('/admin/tours');
    };

    return (
        <div className="admin-form-container">
            <div className="management-header">
                <Link to="/admin/tours" className="btn-back">
                    <ArrowLeft size={18} /> {isAr ? 'العودة للإدارة' : 'Back to Management'}
                </Link>
                <h1>{isEdit ? (isAr ? 'تعديل الرحلة' : 'Edit Tour') : (isAr ? 'إضافة رحلة جديدة' : 'Add New Tour')}</h1>
            </div>

            <form onSubmit={handleSubmit} className="card p-8">
                <div className="form-grid">
                    <div className="form-group">
                        <label>{isAr ? 'العنوان' : 'Title'}</label>
                        <input name="title" value={formData.title} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>{isAr ? 'العنوان (بالعربية)' : 'Title (Arabic)'}</label>
                        <input name="title_ar" value={formData.title_ar} onChange={handleChange} required dir="rtl" />
                    </div>

                    <div className="form-group">
                        <label>{isAr ? 'الموقع' : 'Location'}</label>
                        <input name="location" value={formData.location} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>{isAr ? 'الموقع (بالعربية)' : 'Location (Arabic)'}</label>
                        <input name="location_ar" value={formData.location_ar} onChange={handleChange} required dir="rtl" />
                    </div>

                    <div className="form-group">
                        <label>{isAr ? 'الفئة' : 'Category'}</label>
                        <select name="category" value={formData.category} onChange={handleChange}>
                            <option value="Adventures">Adventures</option>
                            <option value="Beaches">Beaches</option>
                            <option value="Family">Family</option>
                            <option value="Honeymoon">Honeymoon</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>{isAr ? 'الفئة (بالعربية)' : 'Category (Arabic)'}</label>
                        <select name="category_ar" value={formData.category_ar} onChange={handleChange} dir="rtl">
                            <option value="مغامرات">مغامرات</option>
                            <option value="شواطئ">شواطئ</option>
                            <option value="عائلي">عائلي</option>
                            <option value="شهر عسل">شهر عسل</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>{isAr ? 'السعر ($)' : 'Price ($)'}</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>{isAr ? 'المدة' : 'Duration'}</label>
                        <input name="duration" value={formData.duration} onChange={handleChange} required placeholder="e.g. 7 Days" />
                    </div>

                    <div className="form-group full-width">
                        <label>{isAr ? 'رابط الصورة الرئيسية' : 'Featured Image URL'}</label>
                        <div className="flex gap-2">
                            <input name="image" value={formData.image} onChange={handleChange} required className="flex-1" />
                            <button type="button" className="btn-secondary" onClick={() => toast.success(isAr ? 'تم محاكاة الرفع' : 'Simulating upload...')}><ImageIcon size={18} /></button>
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>{isAr ? 'الوصف' : 'Description'}</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} required rows="4"></textarea>
                    </div>
                    <div className="form-group full-width">
                        <label>{isAr ? 'الوصف (بالعربية)' : 'Description (Arabic)'}</label>
                        <textarea name="description_ar" value={formData.description_ar} onChange={handleChange} required rows="4" dir="rtl"></textarea>
                    </div>

                    <div className="form-group full-width">
                        <label>{isAr ? 'العناصر المميزة' : 'Highlights'}</label>
                        <div className="flex gap-2 mb-2">
                            <input placeholder="English" value={newHighlight} onChange={e => setNewHighlight(e.target.value)} className="flex-1" />
                            <input placeholder="Arabic" value={newHighlightAr} onChange={e => setNewHighlightAr(e.target.value)} className="flex-1" dir="rtl" />
                            <button type="button" onClick={addHighlight} className="btn btn-primary"><Plus size={18} /></button>
                        </div>
                        <ul className="highlights-list mt-2">
                            {formData.highlights.map((h, i) => (
                                <li key={i} className="flex items-center justify-between p-2 bg-soft rounded mb-1">
                                    <span>{h} / {formData.highlights_ar[i]}</span>
                                    <button type="button" onClick={() => removeHighlight(i)} className="text-danger"><Trash2 size={16} /></button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="button" onClick={() => navigate('/admin/tours')} className="btn btn-secondary">
                        <X size={18} /> {isAr ? 'إلغاء' : 'Cancel'}
                    </button>
                    <button type="submit" className="btn btn-primary">
                        <Save size={18} /> {isEdit ? (isAr ? 'حفظ التعديلات' : 'Save Changes') : (isAr ? 'إضافة الرحلة' : 'Add Tour')}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default TourForm;
