import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "nav": {
                "home": "Home",
                "tours": "Tours",
                "book": "Book Now",
                "login": "Login",
                "logout": "Logout"
            },
            "hero": {
                "title": "Explore the World with Antigravity",
                "subtitle": "Discover breathtaking destinations and unforgettable experiences tailored just for you.",
                "explore": "Explore All Tours",
                "custom": "Book a Custom Trip"
            },
            "home": {
                "trending_title": "Trending Destinations",
                "trending_subtitle": "Hand-picked tours by our travel experts just for you.",
                "why_title": "Why Travel With Us?",
                "feature_1_title": "Best Price Guarantee",
                "feature_1_desc": "Find a better price? We'll match it or give you the difference.",
                "feature_2_title": "Trusted Local Guides",
                "feature_2_desc": "Our guides are experts passionate about sharing their secrets.",
                "feature_3_title": "Free Cancellation",
                "feature_3_desc": "Plans change? No problem. Cancel for free up to 24h before."
            },
            "common": {
                "search": "Search destination or tour name...",
                "filter": "Filters",
                "price": "Price",
                "category": "Category",
                "max_price": "Max Price",
                "reset": "Reset Filters",
                "no_results": "No tours found matching your criteria.",
                "view_details": "View Details",
                "showing": "Showing {{count}} tours",
                "back_to_tours": "Back to Tours",
                "sort_by": "Sort By",
                "cheapest": "Cheapest First",
                "high_rated": "Highest Rated",
                "all_ratings": "All Ratings",
                "min_rating": "{{count}}+ Stars",
                "country": "Country",
                "all_countries": "All Countries"
            },
            "categories": {
                "all": "All Categories",
                "adventures": "Adventures",
                "beaches": "Beaches",
                "family": "Family",
                "honeymoon": "Honeymoon"
            },
            "booking": {
                "title": "Book Your Adventure",
                "subtitle": "Your journey of a lifetime is just one step away.",
                "confirmed": "Booking Confirmed!",
                "thanks": "Thank you for choosing Travel Tour. We've received your request for {{title}} and will contact you shortly.",
                "pay_later": "Pay at Destination",
                "no_deposit": "No deposit needed now",
                "pay_now": "Pay Online Now",
                "secure_online": "Secure online payment",
                "choose_tour": "Choose a tour",
                "trip_info": "Trip Information",
                "personal_details": "Personal Details",
                "special_req": "Special Requirements",
                "secure_payment_book": "Secure Payment & Book",
                "confirm_free": "Confirm Free Booking",
                "full_name": "Full Name",
                "email": "Email Address",
                "phone": "Phone Number",
                "date": "Preferred Date",
                "travelers": "Travelers",
                "total_price": "Total Price",
                "price_summary": "Price Summary",
                "per_person": "per person",
                "booking_summary_title": "Booking Summary"
            },
            "details": {
                "about": "About this tour",
                "itinerary": "Itinerary",
                "highlights": "Highlights",
                "reviews": "Traveler Reviews",
                "max_people": "Max People",
                "group_size": "Group Size",
                "nights": "Nights",
                "day": "Day",
                "book_now": "Book This Tour Now",
                "no_card": "No credit card required to book"
            },
            "tour_meta": {
                "days": "Days",
                "rating": "Rating"
            }
        }
    },
    ar: {
        translation: {
            "nav": {
                "home": "الرئيسية",
                "tours": "الرحلات",
                "book": "احجز الآن",
                "login": "دخول",
                "logout": "خروج"
            },
            "hero": {
                "title": "استكشف العالم مع أنتي-جرافيتي",
                "subtitle": "اكتشف وجهات خلابة وتجارب لا تُنسى مصممة خصيصًا لك.",
                "explore": "استكشف جميع الرحلات",
                "custom": "احجز رحلة مخصصة"
            },
            "home": {
                "trending_title": "وجهات شائعة",
                "trending_subtitle": "رحلات مختارة بعناية من قبل خبراء السفر لدينا خصيصاً لك.",
                "why_title": "لماذا تسافر معنا؟",
                "feature_1_title": "ضمان أفضل سعر",
                "feature_1_desc": "وجدت سعراً أفضل؟ سنقوم بمطابقته أو تعويضك بالفرق.",
                "feature_2_title": "مرشدون محليون موثوقون",
                "feature_2_desc": "مرشدونا خبراء شغوفون بمشاركة أسرار وجهاتهم.",
                "feature_3_title": "إلغاء مجاني",
                "feature_3_desc": "تغيرت خططك؟ لا مشكلة. استرداد كامل حتى ٢٤ ساعة قبل الرحلة."
            },
            "common": {
                "search": "ابحث عن وجهة أو اسم رحلة...",
                "filter": "تصفية",
                "price": "السعر",
                "category": "الفئة",
                "max_price": "أقصى سعر",
                "reset": "إعادة تعيين",
                "no_results": "لم يتم العثور على رحلات تطابق بحثك.",
                "view_details": "عرض التفاصيل",
                "showing": "يعرض {{count}} من الرحلات",
                "back_to_tours": "العودة للرحلات",
                "sort_by": "ترتيب حسب",
                "cheapest": "الأرخص أولاً",
                "high_rated": "الأعلى تقييماً",
                "all_ratings": "جميع التقييمات",
                "min_rating": "{{count}}+ نجوم",
                "country": "الدولة",
                "all_countries": "جميع الدول"
            },
            "categories": {
                "all": "جميع الفئات",
                "adventures": "مغامرات",
                "beaches": "شواطئ",
                "family": "عائلية",
                "honeymoon": "شهر عسل"
            },
            "booking": {
                "title": "احجز مغامرتك",
                "subtitle": "رحلة العمر تبعد خطوة واحدة فقط.",
                "confirmed": "تم تأكيد الحجز!",
                "thanks": "شكراً لاختيارك ترافيل تور. لقد استلمنا طلبك لرحلة {{title}} وسنتواصل معك قريباً.",
                "pay_later": "الدفع عند الوصول",
                "no_deposit": "لا حاجة للدفع الآن",
                "pay_now": "ادفع أونلاين الآن",
                "secure_online": "دفع إلكتروني آمن",
                "choose_tour": "اختر رحلة",
                "trip_info": "معلومات الرحلة",
                "personal_details": "البيانات الشخصية",
                "special_req": "متطلبات خاصة",
                "secure_payment_book": "دفع آمن وحجز",
                "confirm_free": "تأكيد الحجز المجاني",
                "full_name": "الاسم الكامل",
                "email": "البريد الإلكتروني",
                "phone": "رقم الهاتف",
                "date": "التاريخ المفضل",
                "travelers": "المسافرون",
                "total_price": "إجمالي السعر",
                "price_summary": "ملخص السعر",
                "per_person": "للشخص الواحد",
                "booking_summary_title": "ملخص الحجز"
            },
            "details": {
                "about": "عن هذه الرحلة",
                "itinerary": "برنامج الرحلة",
                "highlights": "أبرز المعالم",
                "reviews": "تقييمات المسافرين",
                "max_people": "أقصى عدد للأشخاص",
                "group_size": "حجم المجموعة",
                "nights": "ليالي",
                "day": "يوم",
                "book_now": "احجز هذه الرحلة الآن",
                "no_card": "لا توجد حاجة لبطاقة ائتمان للحجز"
            },
            "tour_meta": {
                "days": "أيام",
                "rating": "التقييم"
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
