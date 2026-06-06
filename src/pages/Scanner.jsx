import { useState, useRef, useCallback } from 'react';
import './Scanner.css';

// Mock AI analysis results
const mockHalalResults = [
  {
    isHalal: true,
    confidence: 96,
    productName: 'Chicken Biryani',
    status: 'HALAL CERTIFIED',
    certBody: 'BSTI Halal Certification',
    details: [
      { label: 'Meat Source', value: 'Zabiha Halal Chicken', ok: true },
      { label: 'Alcohol Content', value: 'None Detected', ok: true },
      { label: 'Pork Derivatives', value: 'Not Present', ok: true },
      { label: 'Certification Mark', value: 'Valid & Verified', ok: true },
      { label: 'Additives', value: 'All Permissible (E-codes)', ok: true },
    ],
    recommendation: 'This food is safe to consume according to Islamic dietary laws.',
  },
  {
    isHalal: false,
    confidence: 91,
    productName: 'Mixed Processed Food',
    status: 'NOT HALAL',
    certBody: 'No Certification Found',
    details: [
      { label: 'Meat Source', value: 'Unknown/Unverified', ok: false },
      { label: 'Alcohol Content', value: 'Trace detected (E422)', ok: false },
      { label: 'Pork Derivatives', value: 'Gelatin may be present', ok: false },
      { label: 'Certification Mark', value: 'Not Found', ok: false },
      { label: 'Additives', value: 'Some questionable E-codes', ok: false },
    ],
    recommendation: 'This product does not appear to meet halal standards. Avoid consumption.',
  },
  {
    isHalal: true,
    confidence: 88,
    productName: 'Fresh Vegetables',
    status: 'HALAL — NATURALLY PURE',
    certBody: 'No Certification Needed',
    details: [
      { label: 'Origin', value: 'Plant-based — Permissible', ok: true },
      { label: 'Processing', value: 'No Animal Products', ok: true },
      { label: 'Pesticides', value: 'Standard Agricultural', ok: true },
      { label: 'Additives', value: 'None', ok: true },
      { label: 'Cross-contamination', value: 'Low Risk', ok: true },
    ],
    recommendation: 'All vegetables and fruits are halal by nature. Safe to consume.',
  },
];

const commonFoods = [
  { name: 'Biryani', emoji: '🍛' },
  { name: 'Kebab', emoji: '🥙' },
  { name: 'Burger', emoji: '🍔' },
  { name: 'Milk', emoji: '🥛' },
  { name: 'Chocolate', emoji: '🍫' },
  { name: 'Bread', emoji: '🍞' },
];

export default function Scanner() {
  const [mode, setMode] = useState('upload'); // 'upload' | 'camera'
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [quickSearch, setQuickSearch] = useState('');
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setResult(null);
    }
  }, []);

  const handleDragOver = (e) => e.preventDefault();

  const startCamera = async () => {
    setMode('camera');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      alert('Camera access denied. Please use the upload option instead.');
      setMode('upload');
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    canvas.getContext('2d').drawImage(videoRef.current, 0, 0);
    const dataURL = canvas.toDataURL('image/jpeg');
    setImagePreview(dataURL);
    setResult(null);
    // Stop stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
    }
    setMode('upload');
  };

  const analyzeFood = async () => {
    if (!imagePreview && !quickSearch) return;
    setScanning(true);
    setScanProgress(0);
    setResult(null);

    // Simulate AI scanning with progress
    const steps = [
      { progress: 15, delay: 300, msg: 'Processing image...' },
      { progress: 35, delay: 600, msg: 'Detecting food items...' },
      { progress: 55, delay: 900, msg: 'Checking ingredients...' },
      { progress: 75, delay: 1200, msg: 'Verifying certifications...' },
      { progress: 90, delay: 1500, msg: 'Analyzing E-codes...' },
      { progress: 100, delay: 1800, msg: 'Generating report...' },
    ];

    for (const step of steps) {
      await new Promise(r => setTimeout(r, step.delay - (steps[steps.indexOf(step) - 1]?.delay || 0)));
      setScanProgress(step.progress);
    }

    await new Promise(r => setTimeout(r, 400));

    // Random mock result
    const randomResult = mockHalalResults[Math.floor(Math.random() * mockHalalResults.length)];
    setResult(randomResult);
    setScanning(false);
  };

  const resetScanner = () => {
    setImage(null);
    setImagePreview(null);
    setResult(null);
    setScanProgress(0);
    setQuickSearch('');
  };

  return (
    <div className="scanner-page">
      {/* Header */}
      <div className="scanner-header">
        <div className="container">
          <div className="badge">🤖 AI-Powered Analysis</div>
          <h1 className="section-title">Halal Food Scanner</h1>
          <p className="section-subtitle">
            Take a photo or upload an image of any food product. Our AI instantly analyzes ingredients,
            certifications, and E-codes to determine halal status.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="scanner-layout">
          {/* LEFT — Upload / Camera */}
          <div className="scanner-left">
            {/* Mode Tabs */}
            <div className="scanner-tabs">
              <button
                className={`scanner-tab ${mode === 'upload' ? 'scanner-tab--active' : ''}`}
                onClick={() => setMode('upload')}
                id="scanner-tab-upload"
              >
                📁 Upload Photo
              </button>
              <button
                className={`scanner-tab ${mode === 'camera' ? 'scanner-tab--active' : ''}`}
                onClick={startCamera}
                id="scanner-tab-camera"
              >
                📷 Use Camera
              </button>
            </div>

            {/* Camera view */}
            {mode === 'camera' && (
              <div className="scanner-camera">
                <video ref={videoRef} autoPlay playsInline className="scanner-camera__video" />
                <button className="scanner-capture-btn" onClick={capturePhoto} id="scanner-capture-btn">
                  📸 Capture
                </button>
              </div>
            )}

            {/* Upload / Preview */}
            {mode === 'upload' && (
              <>
                {!imagePreview ? (
                  <div
                    className="scanner-dropzone"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onClick={() => fileInputRef.current?.click()}
                    id="scanner-dropzone"
                  >
                    <div className="scanner-dropzone__icon">📷</div>
                    <h3 className="scanner-dropzone__title">Drop your food photo here</h3>
                    <p className="scanner-dropzone__subtitle">or click to browse from your device</p>
                    <p className="scanner-dropzone__hint">Supports: JPG, PNG, WEBP • Max 10MB</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      style={{ display: 'none' }}
                      id="scanner-file-input"
                    />
                  </div>
                ) : (
                  <div className="scanner-preview">
                    <img src={imagePreview} alt="Food to scan" className="scanner-preview__img" />
                    <button className="scanner-preview__remove" onClick={resetScanner} id="scanner-remove-btn">✕ Remove</button>
                  </div>
                )}
              </>
            )}

            {/* Quick Search */}
            <div className="scanner-quick">
              <p className="scanner-quick__title">Or type a food name to check:</p>
              <div className="scanner-quick__input-wrap">
                <input
                  type="text"
                  placeholder="e.g. Chicken Biryani, Gummy Bears..."
                  className="scanner-quick__input"
                  value={quickSearch}
                  onChange={(e) => setQuickSearch(e.target.value)}
                  id="scanner-text-input"
                />
              </div>
              <div className="scanner-quick__chips">
                {commonFoods.map((f) => (
                  <button
                    key={f.name}
                    className="scanner-chip"
                    onClick={() => setQuickSearch(f.name)}
                    id={`scanner-chip-${f.name.toLowerCase()}`}
                  >
                    {f.emoji} {f.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Scan Button */}
            <button
              className={`scanner-btn ${scanning ? 'scanner-btn--scanning' : ''}`}
              onClick={analyzeFood}
              disabled={scanning || (!imagePreview && !quickSearch)}
              id="scanner-analyze-btn"
            >
              {scanning ? (
                <>
                  <div className="scanner-btn__spinner"></div>
                  Analyzing... {scanProgress}%
                </>
              ) : (
                <>🔍 Analyze Halal Status</>
              )}
            </button>

            {/* Progress bar */}
            {scanning && (
              <div className="scanner-progress">
                <div className="scanner-progress__bar" style={{ width: `${scanProgress}%` }}></div>
              </div>
            )}
          </div>

          {/* RIGHT — Results */}
          <div className="scanner-right">
            {!result && !scanning && (
              <div className="scanner-placeholder">
                <div className="scanner-placeholder__icon">🔍</div>
                <h3>Ready to Scan</h3>
                <p>Upload a food photo or type a food name, then click "Analyze Halal Status" to get instant results.</p>
                <div className="scanner-features">
                  {[
                    { icon: '🏷️', text: 'Detects halal certifications' },
                    { icon: '🧪', text: 'Analyzes E-codes & additives' },
                    { icon: '🥩', text: 'Identifies meat sources' },
                    { icon: '🍷', text: 'Detects alcohol content' },
                    { icon: '🐷', text: 'Checks for pork derivatives' },
                  ].map((f, i) => (
                    <div className="scanner-feature-item" key={i}>
                      <span>{f.icon}</span>
                      <span>{f.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {scanning && (
              <div className="scanner-analyzing">
                <div className="scanner-radar">
                  <div className="scanner-radar__ring scanner-radar__ring--1"></div>
                  <div className="scanner-radar__ring scanner-radar__ring--2"></div>
                  <div className="scanner-radar__ring scanner-radar__ring--3"></div>
                  <div className="scanner-radar__center">🔍</div>
                </div>
                <h3 className="scanner-analyzing__title">AI Analysis in Progress</h3>
                <p className="scanner-analyzing__text">
                  Checking halal certifications, ingredients, and E-codes...
                </p>
                <div className="scanner-steps">
                  {['Processing Image', 'Detecting Food', 'Checking Ingredients', 'Verifying Certs', 'Analyzing E-codes', 'Generating Report'].map((step, i) => (
                    <div
                      key={i}
                      className={`scanner-step ${scanProgress > (i + 1) * 16 ? 'scanner-step--done' : scanProgress > i * 16 ? 'scanner-step--active' : ''}`}
                    >
                      <span className="scanner-step__dot"></span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {result && (
              <div className={`scanner-result scanner-result--${result.isHalal ? 'halal' : 'haram'}`}>
                {/* Status Banner */}
                <div className="scanner-result__banner">
                  <div className="scanner-result__icon">
                    {result.isHalal ? '✅' : '❌'}
                  </div>
                  <div>
                    <h2 className="scanner-result__status">{result.status}</h2>
                    <p className="scanner-result__product">{result.productName}</p>
                  </div>
                  <div className="scanner-result__confidence">
                    <span className="scanner-result__confidence-value">{result.confidence}%</span>
                    <span className="scanner-result__confidence-label">Confidence</span>
                  </div>
                </div>

                {/* Certification */}
                <div className="scanner-result__cert">
                  <span>🏅</span>
                  <span>{result.certBody}</span>
                </div>

                {/* Detail Checks */}
                <div className="scanner-result__checks">
                  <h4 className="scanner-result__checks-title">Detailed Analysis</h4>
                  {result.details.map((d, i) => (
                    <div key={i} className="scanner-check">
                      <span className={`scanner-check__icon ${d.ok ? 'scanner-check__icon--ok' : 'scanner-check__icon--fail'}`}>
                        {d.ok ? '✓' : '✗'}
                      </span>
                      <span className="scanner-check__label">{d.label}</span>
                      <span className={`scanner-check__value ${d.ok ? '' : 'scanner-check__value--fail'}`}>{d.value}</span>
                    </div>
                  ))}
                </div>

                {/* Recommendation */}
                <div className={`scanner-recommendation ${result.isHalal ? 'scanner-recommendation--halal' : 'scanner-recommendation--haram'}`}>
                  <span>{result.isHalal ? '💚' : '⚠️'}</span>
                  <p>{result.recommendation}</p>
                </div>

                {/* Actions */}
                <div className="scanner-result__actions">
                  <button className="btn-secondary" onClick={resetScanner} id="scanner-scan-again-btn">
                    🔄 Scan Again
                  </button>
                  <button className="btn-primary" id="scanner-share-btn">
                    📤 Share Result
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="scanner-disclaimer">
          <span>⚠️</span>
          <p>
            <strong>Disclaimer:</strong> This AI scanner provides guidance based on visual analysis and known databases. 
            For absolute certainty, always verify with official halal certification bodies or a qualified Islamic scholar.
          </p>
        </div>
      </div>
    </div>
  );
}
