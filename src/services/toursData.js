import baliImg from '../assets/images/bali.png';
import parisImg from '../assets/images/paris.png';
import maldivesImg from '../assets/images/maldives.png';
import amalfiImg from '../assets/images/amalfi.png';
import swissImg from '../assets/images/swiss.png';

export const toursData = [
    {
        id: 1,
        title: 'Bali Paradise & Temples',
        title_ar: 'بالي - المعابد والجنة',
        location: 'Indonesia',
        location_ar: 'إندونيسيا',
        category: 'Beaches',
        category_ar: 'شواطئ',
        price: 1200,
        rating: 4.9,
        duration: '7 Days',
        duration_ar: '7 أيام',
        nights: 6,
        maxPeople: 15,
        image: baliImg,
        images: [baliImg, maldivesImg, amalfiImg],
        coordinates: { lat: -8.3405, lng: 115.092 },
        meetingPoints: [
            { name: 'Ngurah Rai Airport', name_ar: 'مطار نجوراه راي', lat: -8.7482, lng: 115.1671, time: '10:00 AM' },
            { name: 'Ubud Center', name_ar: 'مركز أوبود', lat: -8.5069, lng: 115.2625, time: '11:30 AM' }
        ],
        description: 'Explore the lush jungles and ancient temples of Bali.',
        description_ar: 'استكشف الأدغال المورقة والمعابد القديمة في بالي.',
        itinerary: [
            { day: 1, title: 'Arrival in Denpasar', title_ar: 'الوصول إلى دنباسار', description: 'Meet your guide and transfer to your hotel.', description_ar: 'قابِل مرشدك وانتقل إلى الفندق.' },
            { day: 2, title: 'Ubud Culture', title_ar: 'ثقافة أوبود', description: 'Visit Monkey Forest and local craft markets.', description_ar: 'قم بزيارة غابة القرود وأسواق الحرف المحلية.' },
            { day: 3, title: 'Water Temples', title_ar: 'معابد المياه', description: 'Explore Tanah Lot and Ulun Danu Beratan.', description_ar: 'استكشف معبد تناه لوت وأولون دانو براتان.' }
        ],
        reviews: [
            { user: 'Sarah J.', rating: 5, comment: 'Life changing experience!', date: '2025-10-12' },
            { user: 'Ali Ahmed', rating: 4.5, comment: 'Great organization.', date: '2025-11-05' }
        ],
        highlights: ['Sacred Monkey Forest', 'Tegallalang Rice Terrace', 'Tanah Lot Sunset', 'Infinity Pool Experience'],
        highlights_ar: ['غابة القرود المقدسة', 'مدرجات أرز تيغلالانغ', 'غروب الشمس في تناه لوت', 'تجربة المسبح اللامتناهي']
    },
    {
        id: 2,
        title: 'Paris Romantic Getaway',
        title_ar: 'باريس - رحلة رومانسية',
        location: 'France',
        location_ar: 'فرنسا',
        category: 'Honeymoon',
        category_ar: 'شهر عسل',
        price: 2500,
        rating: 4.8,
        duration: '5 Days',
        duration_ar: '5 أيام',
        nights: 4,
        maxPeople: 2,
        image: parisImg,
        images: [parisImg, amalfiImg, swissImg],
        coordinates: { lat: 48.8566, lng: 2.3522 },
        meetingPoints: [
            { name: 'Eiffel Tower Entrance', name_ar: 'مدخل برج إيفل', lat: 48.8584, lng: 2.2945, time: '09:00 AM' },
            { name: 'Louvre Pyramid', name_ar: 'هرم اللوفر', lat: 48.8606, lng: 2.3376, time: '02:00 PM' }
        ],
        description: 'A magical stay in the city of lights and love.',
        description_ar: 'إقامة ساحرة في مدينة الأنوار والحب.',
        itinerary: [
            { day: 1, title: 'Eiffel Tower Tour', title_ar: 'جولة برج إيفل', description: 'VIP access to the second floor.', description_ar: 'دخول VIP للدور الثاني.' },
            { day: 2, title: 'Louvre Art', title_ar: 'فن اللوفر', description: 'A guided walk through the world’s largest museum.', description_ar: 'جولة سياحية في أكبر متحف في العالم.' }
        ],
        reviews: [
            { user: 'Emma L.', rating: 5, comment: 'The most romantic trip ever.', date: '2026-01-02' }
        ],
        highlights: ['Eiffel Tower Dinner', 'Seine River Cruise', 'Louvre Guided Tour', 'Montmartre Walk'],
        highlights_ar: ['عشاء في برج إيفل', 'رحلة نهر السين', 'جولة سياحية في اللوفر', 'نزهة في مونمارتر']
    },
    {
        id: 3,
        title: 'Maldives Luxury Overwater',
        title_ar: 'المالديف - الرفاهية المائية',
        location: 'Maldives',
        location_ar: 'المالديف',
        category: 'Beaches',
        category_ar: 'شواطئ',
        price: 4800,
        rating: 5.0,
        duration: '10 Days',
        duration_ar: '10 أيام',
        nights: 9,
        maxPeople: 4,
        image: maldivesImg,
        images: [maldivesImg, baliImg, amalfiImg],
        coordinates: { lat: 3.2028, lng: 73.2207 },
        meetingPoints: [
            { name: 'Velana International Airport', name_ar: 'مطار فيلانا الدولي', lat: 4.1918, lng: 73.5291, time: '08:00 AM' }
        ],
        description: 'Experience pure bliss in your private overwater villa.',
        description_ar: 'استمتع بالنعيم الخالص في فيلتك الخاصة فوق الماء.',
        itinerary: [
            { day: 1, title: 'Speedboat Transfer', title_ar: 'نقل بالقارب السريع', description: 'Arrival at the luxury resort.', description_ar: 'الوصول إلى المنتجع الفخم.' }
        ],
        reviews: [
            { user: 'Jason M.', rating: 5, comment: 'Paradise on earth.', date: '2025-12-20' }
        ],
        highlights: ['Overwater Villa Stay', 'Private Beach Dinner', 'Snorkeling Safari', 'Luxury Spa Treament'],
        highlights_ar: ['إقامة في فيلا فوق الماء', 'عشاء خاص على الشاطئ', 'سفاري الغوص', 'علاج في سبا فاخر']
    },
    {
        id: 4,
        title: 'Amalfi Coast Discovery',
        title_ar: 'ساحل أمالفي - الاكتشاف',
        location: 'Italy',
        location_ar: 'إيطاليا',
        category: 'Family',
        category_ar: 'عائلية',
        price: 1800,
        rating: 4.7,
        duration: '6 Days',
        duration_ar: '6 أيام',
        nights: 5,
        maxPeople: 8,
        image: amalfiImg,
        images: [amalfiImg, parisImg, swissImg],
        coordinates: { lat: 40.6333, lng: 14.6027 },
        meetingPoints: [
            { name: 'Positano Ferry Terminal', name_ar: 'محطة عبّارات بوزيتانو', lat: 40.6274, lng: 14.484, time: '09:30 AM' }
        ],
        description: 'Sail along the stunning Mediterranean coastline.',
        description_ar: 'أبحِر على طول ساحل البحر الأبيض المتوسط المذهل.',
        itinerary: [
            { day: 1, title: 'Welcome to Positano', title_ar: 'مرحباً في بوزيتانو', description: 'Explore the colorful hillside village.', description_ar: 'استكشف القرية الملونة على منحدر الجبل.' }
        ],
        reviews: [],
        highlights: ['Positano Views', 'Private Boat Cruise', 'Amalfi Cathedral', 'Limoncello Tasting'],
        highlights_ar: ['إطلالات بوزيتانو', 'رحلة بحرية خاصة', 'كاتدرائية أمالفي', 'تذوق الليمونشيلو']
    },
    {
        id: 5,
        title: 'Swiss Alps Train Tour',
        title_ar: 'جبال الألب السويسرية',
        location: 'Switzerland',
        location_ar: 'سويسرا',
        category: 'Adventures',
        category_ar: 'مغامرات',
        price: 3200,
        rating: 4.9,
        duration: '8 Days',
        duration_ar: '8 أيام',
        nights: 7,
        maxPeople: 12,
        image: swissImg,
        images: [swissImg, amalfiImg, baliImg],
        coordinates: { lat: 46.8182, lng: 8.2275 },
        meetingPoints: [
            { name: 'Zurich Central Station', name_ar: 'محطة زيورخ المركزية', lat: 47.3779, lng: 8.5402, time: '08:30 AM' }
        ],
        description: 'Breathtaking mountain views and scenic train rides.',
        description_ar: 'مناظر جبلية خلابة ورحلات قطار ساحرة.',
        itinerary: [
            { day: 1, title: 'Zurich Arrival', title_ar: 'الوصول إلى زيورخ', description: 'Start your journey from the heart of Switzerland.', description_ar: 'ابدأ رحلتك من قلب سويسرا.' }
        ],
        reviews: [],
        highlights: ['Glacier Express', 'Jungfraujoch Peak', 'Lucerne Lake View', 'Luxury Train Journey'],
        highlights_ar: ['قطار جلاسير إكسبريس', 'قمة يونغفراويوخ', 'إطلالة بحيرة لوسيرن', 'رحلة قطار فاخرة']
    }
];
