import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

// Fix for default marker icons in Leaflet with React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom component to handle view centering
function ChangeView({ center, zoom }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center, zoom);
    }, [center, zoom, map]);
    return null;
}

const MapView = ({ center, markers = [], zoom = 13 }) => {
    const { i18n } = useTranslation();
    const isAr = i18n.language === 'ar';

    if (!center) return null;

    const defaultCenter = [center.lat, center.lng];

    return (
        <div className="map-view-wrapper">
            <MapContainer
                center={defaultCenter}
                zoom={zoom}
                scrollWheelZoom={false}
                style={{ height: '100%', width: '100%', borderRadius: '12px' }}
            >
                <ChangeView center={defaultCenter} zoom={zoom} />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {/* Main Destination Marker */}
                <Marker position={defaultCenter}>
                    <Popup>
                        <div className="map-popup-content">
                            <strong>{isAr ? "الوجهة الرئيسية" : "Main Destination"}</strong>
                        </div>
                    </Popup>
                </Marker>

                {/* Meeting Point Markers */}
                {markers.map((point, idx) => (
                    <Marker key={idx} position={[point.lat, point.lng]}>
                        <Popup>
                            <div className="map-popup-content">
                                <strong>{isAr ? point.name_ar : point.name}</strong>
                                <p>{isAr ? `الوقت: ${point.time}` : `Time: ${point.time}`}</p>
                                <p className="meeting-label">{isAr ? "نقطة تجمع" : "Meeting Point"}</p>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default MapView;
