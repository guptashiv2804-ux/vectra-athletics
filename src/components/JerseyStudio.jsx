import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCw, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useQuote } from '../context/quoteStore';
import { formatINR } from '../data/catalog';

const COLOR_PRESETS = [
  { label: 'Black / Lime', primary: '#12151C', secondary: '#242A36', accent: '#C9FF22' },
  { label: 'White / Black', primary: '#F1F3F5', secondary: '#D1D5DB', accent: '#111318' },
  { label: 'Royal / Sky', primary: '#1D4ED8', secondary: '#1E3A8A', accent: '#38BDF8' },
  { label: 'Red / Gold', primary: '#B91C1C', secondary: '#450A0A', accent: '#FDE047' },
  { label: 'Green / Gold', primary: '#065F46', secondary: '#022C22', accent: '#FACC15' },
];

const PATTERNS = [
  { id: 'raglan', label: 'Classic Raglan' },
  { id: 'sash', label: 'Diagonal Sash' },
  { id: 'stripe', label: 'Center Stripe' },
  { id: 'horizon', label: 'Two-Tone' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function JerseyStudio({ compact = false }) {
  const { quoteItems, addToQuote, updateItemQty, setDrawerOpen, setCustomDraft } = useQuote();
  const navigate = useNavigate();

  const [paletteIdx, setPaletteIdx] = useState(0);
  const [pattern, setPattern] = useState('raglan');
  const [teamName, setTeamName] = useState('VECTRA FC');
  const [squadNumber, setSquadNumber] = useState('10');
  const [selectedSize, setSelectedSize] = useState('M');
  const [view, setView] = useState('front');

  const activePalette = COLOR_PRESETS[paletteIdx];
  const { primary, secondary, accent } = activePalette;
  const isLightBody = primary.toLowerCase() === '#f1f3f5';
  const inkColor = isLightBody ? '#111318' : '#F6F7F5';

  const patternLabel = PATTERNS.find((p) => p.id === pattern)?.label || pattern;
  const summary = `${teamName || 'Custom'} · #${squadNumber || '00'} · ${patternLabel}`;
  const customProductId = `custom-kit-${pattern}`;
  const customProductName = `Custom Jersey (${teamName || 'Team'})`;

  const bagEntry = quoteItems.find(
    (entry) =>
      entry.productId === customProductId &&
      entry.color === activePalette.label &&
      entry.size === selectedSize &&
      entry.notes === summary
  );
  const bagQty = bagEntry ? bagEntry.quantity : 0;
  const unitPrice = 1499;

  const handleAddCustomKit = () => {
    setCustomDraft({
      teamName,
      squadNumber,
      pattern: patternLabel,
      color: activePalette.label,
      size: selectedSize,
      quantity: bagQty + 1,
    });

    addToQuote(
      {
        productId: customProductId,
        name: customProductName,
        color: activePalette.label,
        size: selectedSize,
        quantity: 1,
        unitPrice: 1499,
        image: '/images/jersey-pro.jpg',
        notes: summary,
      },
      false
    );
  };

  const handleRequestMockup = () => {
    setCustomDraft({
      teamName,
      squadNumber,
      pattern: patternLabel,
      color: activePalette.label,
      size: selectedSize,
      quantity: Math.max(1, bagQty),
    });
    navigate('/contact');
  };

  return (
    <div className="studio-shell">
      <div className="studio-stage">
        <div className="studio-stage-header">
          <span className="mono-spec" style={{ color: 'var(--accent-volt)' }}>
            {view === 'front' ? 'Front Preview' : 'Back Preview'}
          </span>
          <button
            type="button"
            className="studio-toggle-btn"
            onClick={() => setView((v) => (v === 'front' ? 'back' : 'front'))}
          >
            <RotateCw size={14} />
            Show {view === 'front' ? 'Back' : 'Front'}
          </button>
        </div>

        <div className="jersey-canvas-wrap">
          <svg
            viewBox="0 0 360 400"
            className="jersey-svg"
            role="img"
            aria-label={`Custom ${teamName} jersey preview (${view} view)`}
          >
            <defs>
              <clipPath id="torsoClip">
                <path d="M108 58 L142 46 Q180 62 218 46 L252 58 L320 112 L292 178 L256 154 L256 352 Q180 364 104 352 L104 154 L68 178 L40 112 Z" />
              </clipPath>
            </defs>

            <ellipse cx="180" cy="378" rx="95" ry="12" fill="rgba(0,0,0,0.45)" />

            <g clipPath="url(#torsoClip)">
              <rect x="30" y="30" width="300" height="350" fill={primary} />

              {pattern === 'raglan' && (
                <>
                  <path d="M40 112 L130 50 L114 156 L68 178 Z" fill={secondary} />
                  <path d="M320 112 L230 50 L246 156 L292 178 Z" fill={secondary} />
                  <path d="M52 102 L126 52 L132 62 L58 112 Z" fill={accent} />
                  <path d="M308 102 L234 52 L228 62 L302 112 Z" fill={accent} />
                </>
              )}

              {pattern === 'sash' && (
                <>
                  <polygon points="80,35 145,35 280,360 215,360" fill={secondary} />
                  <polygon points="145,35 162,35 297,360 280,360" fill={accent} />
                </>
              )}

              {pattern === 'stripe' && (
                <>
                  <rect x="150" y="35" width="60" height="335" fill={secondary} />
                  <rect x="142" y="35" width="8" height="335" fill={accent} />
                  <rect x="210" y="35" width="8" height="335" fill={accent} />
                </>
              )}

              {pattern === 'horizon' && (
                <>
                  <rect x="30" y="205" width="300" height="175" fill={secondary} />
                  <rect x="30" y="196" width="300" height="10" fill={accent} />
                </>
              )}

              <path d="M40 112 L68 178 L76 173 L49 107 Z" fill={accent} opacity="0.9" />
              <path d="M320 112 L292 178 L284 173 L311 107 Z" fill={accent} opacity="0.9" />
            </g>

            <path
              d="M108 58 L142 46 Q180 62 218 46 L252 58 L320 112 L292 178 L256 154 L256 352 Q180 364 104 352 L104 154 L68 178 L40 112 Z"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2"
            />

            {view === 'front' ? (
              <path
                d="M142 46 Q180 80 218 46 L210 42 Q180 66 150 42 Z"
                fill={accent}
              />
            ) : (
              <path
                d="M142 46 Q180 58 218 46 L212 42 Q180 50 148 42 Z"
                fill={accent}
              />
            )}

            {view === 'front' ? (
              <>
                <g transform="translate(208, 102)">
                  <path d="M0 24 L14 0 L28 24 H20 L14 13 L8 24 Z" fill={accent} />
                </g>

                <text
                  x="138"
                  y="124"
                  textAnchor="middle"
                  fill={inkColor}
                  fontFamily="Barlow Condensed, sans-serif"
                  fontWeight="800"
                  fontSize="26"
                >
                  {squadNumber || '10'}
                </text>

                <text
                  x="180"
                  y="186"
                  textAnchor="middle"
                  fill={inkColor}
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="700"
                  fontSize="20"
                  letterSpacing="2"
                >
                  {(teamName || 'VECTRA FC').slice(0, 14).toUpperCase()}
                </text>
              </>
            ) : (
              <>
                <text
                  x="180"
                  y="112"
                  textAnchor="middle"
                  fill={inkColor}
                  fontFamily="Barlow Condensed, sans-serif"
                  fontWeight="700"
                  fontSize="24"
                  letterSpacing="3"
                >
                  {(teamName || 'VECTRA FC').slice(0, 14).toUpperCase()}
                </text>

                <text
                  x="180"
                  y="246"
                  textAnchor="middle"
                  fill={accent}
                  fontFamily="Barlow Condensed, sans-serif"
                  fontWeight="800"
                  fontSize="126"
                >
                  {squadNumber || '10'}
                </text>
              </>
            )}
          </svg>
        </div>

        <div className="studio-stage-meta">
          <span>Size: {selectedSize}</span>
          <span>·</span>
          <span>Custom Name &amp; Number</span>
          <span>·</span>
          <span>{formatINR(unitPrice)} per jersey (₹149 flat shipping)</span>
        </div>
      </div>

      {/* Controls Panel */}
      <div className="studio-controls">
        <div className="studio-control-group">
          <div className="studio-label">1. Style</div>
          <div className="chip-group">
            {PATTERNS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`studio-chip ${pattern === item.id ? 'is-selected' : ''}`}
                onClick={() => setPattern(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-control-group">
          <div className="studio-label">2. Team Colors</div>
          <div className="preset-swatches">
            {COLOR_PRESETS.map((preset, idx) => (
              <button
                key={preset.label}
                type="button"
                className={`preset-pill ${paletteIdx === idx ? 'is-selected' : ''}`}
                onClick={() => setPaletteIdx(idx)}
              >
                <span
                  className="swatch-dot"
                  style={{
                    background: `linear-gradient(135deg, ${preset.primary} 55%, ${preset.accent} 55%)`,
                  }}
                />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="studio-inputs-grid">
          <label className="studio-field">
            <span className="studio-label">3. Team or Player Name</span>
            <input
              type="text"
              maxLength={14}
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="e.g. VECTRA FC"
            />
          </label>

          <label className="studio-field">
            <span className="studio-label">Number</span>
            <input
              type="text"
              maxLength={3}
              value={squadNumber}
              onChange={(e) => setSquadNumber(e.target.value.replace(/[^0-9]/g, ''))}
              placeholder="10"
            />
          </label>
        </div>

        <div className="studio-control-group">
          <span className="studio-label">4. Choose Size</span>
          <div className="chip-group">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                className={`studio-chip ${selectedSize === size ? 'is-selected' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-footer-actions">
          {bagQty === 0 ? (
            <button type="button" className="btn btn-volt" onClick={handleAddCustomKit}>
              <Plus size={16} />
              Add to Bag ({formatINR(unitPrice)})
            </button>
          ) : (
            <>
              <div
                className="qty-control qty-control--dark"
                style={{ paddingInline: '0.4rem', height: '44px' }}
              >
                <button
                  type="button"
                  onClick={() => updateItemQty(bagEntry.uid, bagQty - 1)}
                  aria-label="Decrease quantity in bag"
                >
                  -
                </button>
                <span style={{ minWidth: '72px' }}>{bagQty} in Bag</span>
                <button
                  type="button"
                  onClick={() => updateItemQty(bagEntry.uid, bagQty + 1)}
                  aria-label="Increase quantity in bag"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="btn btn-volt"
                onClick={() => setDrawerOpen(true)}
              >
                <ShoppingBag size={16} />
                View Bag ({formatINR(bagQty * unitPrice)})
              </button>
            </>
          )}

          {!compact && (
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={handleRequestMockup}
            >
              Ask Team Question
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
