import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './PrayerTimes.css';

const PRAYERS = [
  { key: 'Fajr',    label: 'Fajr',    arabic: 'الفجر',    icon: '🌅', desc: 'Dawn Prayer' },
  { key: 'Sunrise', label: 'Sunrise', arabic: 'الشروق',   icon: '☀️', desc: 'Sunrise' },
  { key: 'Dhuhr',   label: 'Dhuhr',   arabic: 'الظهر',    icon: '🌤️', desc: 'Midday Prayer' },
  { key: 'Asr',     label: 'Asr',     arabic: 'العصر',    icon: '🌇', desc: 'Afternoon Prayer' },
  { key: 'Maghrib', label: 'Maghrib', arabic: 'المغرب',   icon: '🌆', desc: 'Sunset Prayer' },
  { key: 'Isha',    label: 'Isha',    arabic: 'العشاء',   icon: '🌙', desc: 'Night Prayer' },
];

const METHODS = [
  { id: 1,  name: 'University of Islamic Sciences, Karachi' },
  { id: 2,  name: 'Islamic Society of North America (ISNA)' },
  { id: 3,  name: 'Muslim World League' },
  { id: 4,  name: 'Umm Al-Qura University, Makkah' },
  { id: 5,  name: 'Egyptian General Authority of Survey' },
  { id: 15, name: 'Diyanet İşleri Başkanlığı, Turkey' },
  { id: 16, name: 'Spiritual Administration of Muslims of Russia' },
];

const ISLAMIC_FACTS = [
  'The word "Halal" means permissible in Arabic.',
  'Prayer is the second pillar of Islam.',
  'Muslims pray five times a day facing the Kaaba in Mecca.',
  'The call to prayer (Adhan) is one of the most beautiful sounds in Islam.',
  '"And establish prayer and give zakah and bow with those who bow." — Quran 2:43',
  'Fajr prayer must be performed before sunrise.',
  'The Friday Jumu\'ah prayer is obligatory for Muslim men.',
  '"Indeed, prayer prohibits immorality and wrongdoing." — Quran 29:45',
];

function getNextPrayer(times) {
  if (!times) return null;
  const now = new Date();
  const prayerKeys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  for (const key of prayerKeys) {
    const timeStr = times[key];
    if (!timeStr) continue;
    const [h, m] = timeStr.split(':').map(Number);
    const prayerTime = new Date();
    prayerTime.setHours(h, m, 0, 0);
    if (prayerTime > now) {
      return { key, time: timeStr, prayerTime };
    }
  }
  // If all passed, next is Fajr tomorrow
  return { key: 'Fajr', time: times['Fajr'], prayerTime: null };
}

function getTimeRemaining(prayerTime) {
  if (!prayerTime) return null;
  const now = new Date();
  const diff = prayerTime - now;
  if (diff <= 0) return null;
  const hours = Math.floor(diff / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { hours, minutes, seconds };
}

export default function PrayerTimes() {
  const [prayerData, setPrayerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [location, setLocation] = useState({ city: 'Dhaka', country: 'BD', lat: 23.7937, lng: 90.4066 });
  const [method, setMethod] = useState(1);
  const [cityInput, setCityInput] = useState('Dhaka');
  const [countryInput, setCountryInput] = useState('BD');
  const [nextPrayer, setNextPrayer] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [factIndex, setFactIndex] = useState(0);
  const [hijriDate, setHijriDate] = useState(null);
  const timerRef = useRef(null);

  const fetchPrayerTimes = async (lat, lng, methodId) => {
    setLoading(true);
    setError(null);
    try {
      const today = new Date();
      const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
      const res = await axios.get(
        `https://api.aladhan.com/v1/timings/${dateStr}`,
        { params: { latitude: lat, longitude: lng, method: methodId } }
      );
      const data = res.data.data;
      setPrayerData(data);
      setHijriDate(data.date?.hijri);
      const next = getNextPrayer(data.timings);
      setNextPrayer(next);
    } catch (err) {
      setError('Unable to fetch prayer times. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchByCity = async () => {
    setLoading(true);
    setError(null);
    try {
      const today = new Date();
      const dateStr = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
      const res = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity/${dateStr}`,
        { params: { city: cityInput, country: countryInput, method } }
      );
      const data = res.data.data;
      setPrayerData(data);
      setHijriDate(data.date?.hijri);
      const next = getNextPrayer(data.timings);
      setNextPrayer(next);
    } catch {
      setError('City not found. Please check city and country code.');
    } finally {
      setLoading(false);
    }
  };

  const getMyLocation = () => {
    if (!navigator.geolocation) { setError('Geolocation not supported.'); return; }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocation(prev => ({ ...prev, lat: latitude, lng: longitude }));
        fetchPrayerTimes(latitude, longitude, method);
      },
      () => { setError('Unable to get location. Try searching by city.'); setLoading(false); }
    );
  };

  // Initial load
  useEffect(() => {
    fetchPrayerTimes(location.lat, location.lng, method);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!nextPrayer?.prayerTime) return;
    timerRef.current = setInterval(() => {
      const remaining = getTimeRemaining(nextPrayer.prayerTime);
      setCountdown(remaining);
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [nextPrayer]);

  // Rotating facts
  useEffect(() => {
    const interval = setInterval(() => {
      setFactIndex(i => (i + 1) % ISLAMIC_FACTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const now = new Date();
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="prayer-page">
      {/* Header */}
      <div className="prayer-header">
        <div className="prayer-header__bg"></div>
        <div className="container">
          <div className="badge">🕌 Islamic Prayer Schedule</div>
          <h1 className="section-title">Prayer Times</h1>
          <p className="section-subtitle">
            Accurate prayer times based on your location using the AlAdhan calculation system.
          </p>
        </div>
      </div>

      <div className="container">
        {/* Date + Location Bar */}
        <div className="prayer-topbar">
          <div className="prayer-date">
            <p className="prayer-date__day">{dayName}</p>
            <p className="prayer-date__gregorian">{dateStr}</p>
            {hijriDate && (
              <p className="prayer-date__hijri">
                {hijriDate.day} {hijriDate.month?.en} {hijriDate.year} AH
              </p>
            )}
          </div>

          {/* Location Controls */}
          <div className="prayer-controls">
            <div className="prayer-search">
              <input
                type="text"
                placeholder="City"
                value={cityInput}
                onChange={e => setCityInput(e.target.value)}
                className="prayer-input prayer-input--city"
                id="prayer-city-input"
              />
              <input
                type="text"
                placeholder="Country Code (e.g. BD)"
                value={countryInput}
                onChange={e => setCountryInput(e.target.value)}
                className="prayer-input prayer-input--country"
                id="prayer-country-input"
              />
              <select
                value={method}
                onChange={e => setMethod(Number(e.target.value))}
                className="prayer-select"
                id="prayer-method-select"
              >
                {METHODS.map(m => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <div className="prayer-btns">
              <button className="btn-primary" onClick={fetchByCity} disabled={loading} id="prayer-search-btn">
                🔍 Search
              </button>
              <button className="btn-secondary" onClick={getMyLocation} disabled={loading} id="prayer-gps-btn">
                📍 My Location
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="prayer-error" id="prayer-error">
            <span>⚠️</span> {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="prayer-loading">
            <div className="spinner"></div>
            <p>Fetching prayer times...</p>
          </div>
        )}

        {/* Main Content */}
        {prayerData && !loading && (
          <div className="prayer-layout">
            {/* Next Prayer Countdown */}
            {nextPrayer && (
              <div className="prayer-next" id="prayer-next-card">
                <div className="prayer-next__label">Next Prayer</div>
                <div className="prayer-next__name">
                  {PRAYERS.find(p => p.key === nextPrayer.key)?.icon || '🕌'} {nextPrayer.key}
                </div>
                <div className="prayer-next__arabic">
                  {PRAYERS.find(p => p.key === nextPrayer.key)?.arabic}
                </div>
                <div className="prayer-next__time">{nextPrayer.time}</div>
                {countdown && (
                  <div className="prayer-countdown">
                    <div className="prayer-countdown__unit">
                      <span className="prayer-countdown__value">{String(countdown.hours).padStart(2, '0')}</span>
                      <span className="prayer-countdown__label">Hours</span>
                    </div>
                    <span className="prayer-countdown__sep">:</span>
                    <div className="prayer-countdown__unit">
                      <span className="prayer-countdown__value">{String(countdown.minutes).padStart(2, '0')}</span>
                      <span className="prayer-countdown__label">Minutes</span>
                    </div>
                    <span className="prayer-countdown__sep">:</span>
                    <div className="prayer-countdown__unit">
                      <span className="prayer-countdown__value">{String(countdown.seconds).padStart(2, '0')}</span>
                      <span className="prayer-countdown__label">Seconds</span>
                    </div>
                  </div>
                )}
                <p className="prayer-next__location">
                  📍 {prayerData.meta?.timezone || `${location.city}, ${location.country}`}
                </p>
              </div>
            )}

            {/* Prayer Times Grid */}
            <div className="prayer-grid">
              {PRAYERS.map((prayer) => {
                const time = prayerData.timings?.[prayer.key];
                const isNext = nextPrayer?.key === prayer.key;
                const isPassed = (() => {
                  if (!time) return false;
                  const [h, m] = time.split(':').map(Number);
                  const t = new Date();
                  t.setHours(h, m, 0, 0);
                  return t < new Date() && !isNext;
                })();
                return (
                  <div
                    key={prayer.key}
                    className={`prayer-card glass-card ${isNext ? 'prayer-card--next' : ''} ${isPassed ? 'prayer-card--passed' : ''}`}
                    id={`prayer-card-${prayer.key.toLowerCase()}`}
                  >
                    <div className="prayer-card__icon">{prayer.icon}</div>
                    <div className="prayer-card__body">
                      <div className="prayer-card__arabic">{prayer.arabic}</div>
                      <div className="prayer-card__name">{prayer.label}</div>
                      <div className="prayer-card__desc">{prayer.desc}</div>
                    </div>
                    <div className="prayer-card__time">{time || '—'}</div>
                    {isNext && <div className="prayer-card__next-badge">Next</div>}
                    {isPassed && <div className="prayer-card__passed-badge">✓ Done</div>}
                  </div>
                );
              })}
            </div>

            {/* Islamic Fact Ticker */}
            <div className="prayer-fact">
              <span className="prayer-fact__icon">📖</span>
              <p className="prayer-fact__text" key={factIndex}>
                {ISLAMIC_FACTS[factIndex]}
              </p>
            </div>

            {/* Additional Info */}
            <div className="prayer-meta-grid">
              {[
                { label: 'Sunrise', value: prayerData.timings?.Sunrise, icon: '☀️' },
                { label: 'Sunset',  value: prayerData.timings?.Sunset,  icon: '🌅' },
                { label: 'Midnight', value: prayerData.timings?.Midnight, icon: '🌑' },
                { label: 'Imsak',   value: prayerData.timings?.Imsak,   icon: '🌙' },
              ].map((item) => (
                <div key={item.label} className="prayer-meta-card" id={`prayer-meta-${item.label.toLowerCase()}`}>
                  <span>{item.icon}</span>
                  <div>
                    <p className="prayer-meta-card__label">{item.label}</p>
                    <p className="prayer-meta-card__value">{item.value || '—'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
