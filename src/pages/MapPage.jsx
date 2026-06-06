import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapPage.css';

// Fix Leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom icons
const createIcon = (emoji, color) => {
  return L.divIcon({
    html: `<div class="custom-marker custom-marker--${color}"><span>${emoji}</span></div>`,
    className: '',
    iconSize: [44, 44],
    iconAnchor: [22, 44],
    popupAnchor: [0, -44],
  });
};

const icons = {
  restaurant: createIcon('🍽️', 'green'),
  mosque: createIcon('🕌', 'teal'),
  butcher: createIcon('🥩', 'red'),
  grocery: createIcon('🛒', 'gold'),
  user: createIcon('📍', 'blue'),
};

// Mock data for nearby places (Bangladesh / Dhaka context)
const mockPlaces = [
  // Restaurants
  { id: 1, type: 'restaurant', name: 'Al-Baik Halal Restaurant', rating: 4.8, distance: '0.3 km', address: '12 Gulshan Ave, Dhaka', hours: '8am - 11pm', certified: true, lat: 23.7937, lng: 90.4066, phone: '+880 17 1234 5678' },
  { id: 2, type: 'restaurant', name: 'Bismillah Kitchen', rating: 4.6, distance: '0.7 km', address: '45 Dhanmondi, Dhaka', hours: '7am - 10pm', certified: true, lat: 23.7411, lng: 90.3733, phone: '+880 18 2345 6789' },
  { id: 3, type: 'restaurant', name: 'Noor Halal Biryani', rating: 4.7, distance: '1.1 km', address: '88 Mirpur Rd, Dhaka', hours: '11am - 11pm', certified: true, lat: 23.7920, lng: 90.3750, phone: '+880 19 3456 7890' },
  { id: 4, type: 'restaurant', name: 'Zaika Halal Grill', rating: 4.5, distance: '1.4 km', address: 'Banani, Dhaka', hours: '12pm - 12am', certified: true, lat: 23.7930, lng: 90.4070, phone: '+880 16 4567 8901' },
  // Mosques
  { id: 5, type: 'mosque', name: 'Baitul Mukarram National Mosque', rating: 5.0, distance: '0.5 km', address: 'Topkhana Rd, Dhaka 1000', hours: 'Open 24h', certified: true, lat: 23.7246, lng: 90.4156, phone: '+880 2 9555 1234' },
  { id: 6, type: 'mosque', name: 'Gulshan Central Mosque', rating: 4.9, distance: '0.8 km', address: 'Gulshan, Dhaka', hours: 'Open 24h', certified: true, lat: 23.7935, lng: 90.4153, phone: '+880 17 5678 9012' },
  { id: 7, type: 'mosque', name: 'Star Mosque (Tara Masjid)', rating: 4.8, distance: '2.0 km', address: 'Armanitola, Old Dhaka', hours: 'Open 24h', certified: true, lat: 23.7126, lng: 90.4071, phone: '+880 2 9558 7890' },
  // Butchers
  { id: 8, type: 'butcher', name: 'Rahman Halal Butcher', rating: 4.7, distance: '0.4 km', address: 'Mohammadpur, Dhaka', hours: '6am - 8pm', certified: true, lat: 23.7656, lng: 90.3658, phone: '+880 17 6789 0123' },
  { id: 9, type: 'butcher', name: 'Al-Amin Fresh Meat', rating: 4.5, distance: '0.9 km', address: 'New Market, Dhaka', hours: '5am - 9pm', certified: true, lat: 23.7410, lng: 90.3847, phone: '+880 18 7890 1234' },
  // Grocery
  { id: 10, type: 'grocery', name: 'Halal Bazar Superstore', rating: 4.6, distance: '0.6 km', address: 'Uttara, Dhaka', hours: '8am - 10pm', certified: true, lat: 23.8695, lng: 90.3854, phone: '+880 19 8901 2345' },
  { id: 11, type: 'grocery', name: 'Islamic Grocery & Store', rating: 4.4, distance: '1.2 km', address: 'Rampura, Dhaka', hours: '9am - 9pm', certified: true, lat: 23.7605, lng: 90.4280, phone: '+880 16 9012 3456' },
];

const filterOptions = [
  { key: 'all', label: 'All Places', icon: '🌐' },
  { key: 'restaurant', label: 'Restaurants', icon: '🍽️' },
  { key: 'mosque', label: 'Mosques', icon: '🕌' },
  { key: 'butcher', label: 'Butcher Shops', icon: '🥩' },
  { key: 'grocery', label: 'Grocery Stores', icon: '🛒' },
];

function RecenterMap({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.setView(coords, 14, { animate: true });
    }
  }, [coords, map]);
  return null;
}

export default function MapPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [userLocation, setUserLocation] = useState([23.7937, 90.4066]); // Default: Dhaka
  const [locationLoading, setLocationLoading] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = mockPlaces.filter((p) => {
    const matchType = activeFilter === 'all' || p.type === activeFilter;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch;
  });

  const getLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation([pos.coords.latitude, pos.coords.longitude]);
          setLocationLoading(false);
        },
        () => {
          setLocationLoading(false);
          alert('Unable to retrieve your location. Using default location (Dhaka).');
        }
      );
    } else {
      setLocationLoading(false);
    }
  };

  const typeColors = {
    restaurant: 'green',
    mosque: 'teal',
    butcher: 'red',
    grocery: 'gold',
  };

  const typeLabels = {
    restaurant: '🍽️ Restaurant',
    mosque: '🕌 Mosque',
    butcher: '🥩 Butcher',
    grocery: '🛒 Grocery',
  };

  return (
    <div className="map-page">
      {/* Header */}
      <div className="map-header">
        <div className="container">
          <div className="badge">🗺️ Location Services</div>
          <h1 className="section-title">Find Halal Places Nearby</h1>
          <p className="section-subtitle">Discover verified halal restaurants, mosques, butcher shops, and grocery stores near you.</p>

          {/* Search & Filter Bar */}
          <div className="map-controls">
            <div className="map-search">
              <span className="map-search__icon">🔍</span>
              <input
                type="text"
                placeholder="Search by name or area..."
                className="map-search__input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="map-search-input"
              />
            </div>

            <button
              className={`btn-primary map-location-btn ${locationLoading ? 'loading' : ''}`}
              onClick={getLocation}
              id="map-get-location-btn"
              disabled={locationLoading}
            >
              {locationLoading ? <span className="spinner-sm"></span> : '📍'}
              {locationLoading ? 'Locating...' : 'Use My Location'}
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="map-filters">
            {filterOptions.map((f) => (
              <button
                key={f.key}
                className={`map-filter-btn ${activeFilter === f.key ? 'map-filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(f.key)}
                id={`map-filter-${f.key}`}
              >
                {f.icon} {f.label}
                <span className="map-filter-count">
                  {f.key === 'all' ? mockPlaces.length : mockPlaces.filter(p => p.type === f.key).length}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Map + Sidebar */}
      <div className="map-layout">
        {/* Sidebar */}
        <div className="map-sidebar">
          <div className="map-sidebar__header">
            <p className="map-sidebar__count">{filtered.length} place{filtered.length !== 1 ? 's' : ''} found</p>
          </div>
          <div className="map-sidebar__list">
            {filtered.map((place) => (
              <div
                key={place.id}
                className={`place-card ${selectedPlace?.id === place.id ? 'place-card--selected' : ''}`}
                onClick={() => setSelectedPlace(place)}
                id={`place-card-${place.id}`}
              >
                <div className={`place-card__type-dot place-card__type-dot--${typeColors[place.type]}`}></div>
                <div className="place-card__content">
                  <div className="place-card__header">
                    <h3 className="place-card__name">{place.name}</h3>
                    {place.certified && (
                      <span className="tag tag-green">✅ Halal</span>
                    )}
                  </div>
                  <p className="place-card__type">{typeLabels[place.type]}</p>
                  <p className="place-card__address">📍 {place.address}</p>
                  <div className="place-card__meta">
                    <span className="place-card__rating">⭐ {place.rating}</span>
                    <span className="place-card__distance">🚶 {place.distance}</span>
                    <span className="place-card__hours">🕐 {place.hours}</span>
                  </div>
                  <a href={`tel:${place.phone}`} className="place-card__phone" id={`place-phone-${place.id}`}>
                    📞 {place.phone}
                  </a>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="map-empty">
                <p>🔍 No places found matching your search.</p>
                <button className="btn-secondary" onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Map */}
        <div className="map-container">
          <MapContainer
            center={userLocation}
            zoom={13}
            style={{ width: '100%', height: '100%' }}
            zoomControl={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <RecenterMap coords={userLocation} />

            {/* User Location */}
            <Marker position={userLocation} icon={icons.user}>
              <Popup>
                <div className="popup-content">
                  <strong>📍 You are here</strong>
                </div>
              </Popup>
            </Marker>

            {/* Place Markers */}
            {filtered.map((place) => (
              <Marker
                key={place.id}
                position={[place.lat, place.lng]}
                icon={icons[place.type] || icons.restaurant}
                eventHandlers={{ click: () => setSelectedPlace(place) }}
              >
                <Popup>
                  <div className="popup-content">
                    <strong>{place.name}</strong>
                    <p style={{ color: '#666', fontSize: '12px', margin: '4px 0' }}>{place.address}</p>
                    <p style={{ fontSize: '12px' }}>⭐ {place.rating} • 🚶 {place.distance}</p>
                    <p style={{ fontSize: '12px', color: '#2aad68' }}>🕐 {place.hours}</p>
                    {place.certified && <span style={{ fontSize: '11px', background: '#1a7a4a22', color: '#2aad68', padding: '2px 8px', borderRadius: '4px', fontWeight: '700' }}>✅ Halal Certified</span>}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Map Legend */}
          <div className="map-legend">
            <p className="map-legend__title">Legend</p>
            {filterOptions.filter(f => f.key !== 'all').map(f => (
              <div key={f.key} className="map-legend__item">
                <span>{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
