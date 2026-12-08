import { useState } from 'react';
import { X, Check, Plus } from 'lucide-react';
import { useQuote } from '../context/quoteStore';
import { formatINR } from '../data/catalog';

export default function ProductModal({ product, onClose }) {
  const { addToQuote } = useQuote();
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes?.includes('M') ? product.sizes.indexOf('M') : 0
  );
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const activeUnitPrice = product.price;
  const activeColor = product.colors[selectedColor] || product.colors[0];
  const displayImage = activeColor.image || product.image;
  const displayFilter = activeColor.filter || 'none';

  return (
    <div
      className="backdrop backdrop--center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={18} />
        </button>

        <div className="modal-media">
          <img
            src={displayImage}
            alt={`${product.name} in ${activeColor.name}`}
            style={{ filter: displayFilter }}
          />
        </div>

        <div className="modal-content">
          <div>
            <span className="eyebrow">{product.categoryLabel}</span>
            <h2
              id="modal-product-title"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.65rem',
                fontWeight: 700,
                marginTop: '0.4rem',
              }}
            >
              {product.name}
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              {product.shortSpec}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              padding: '0.85rem 1rem',
              background: 'var(--bg-page)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div>
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.55rem' }}>
                {formatINR(activeUnitPrice)}
              </strong>{' '}
              <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                per item
              </span>
            </div>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              Flat ₹149 shipping per order
            </span>
          </div>

          <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
            {product.description}
          </p>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {product.features.map((feat) => (
              <li
                key={feat}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  fontSize: '0.88rem',
                }}
              >
                <Check size={15} color="#16A34A" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Color: {product.colors[selectedColor].name}
            </div>
            <div className="chip-group">
              {product.colors.map((color, idx) => (
                <button
                  key={color.name}
                  type="button"
                  className={`choice-chip ${idx === selectedColor ? 'is-selected' : ''}`}
                  onClick={() => setSelectedColor(idx)}
                >
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              Choose Size: {product.sizes[selectedSize]}
            </div>
            <div className="chip-group">
              {product.sizes.map((size, idx) => (
                <button
                  key={size}
                  type="button"
                  className={`choice-chip ${idx === selectedSize ? 'is-selected' : ''}`}
                  onClick={() => setSelectedSize(idx)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.9rem',
              marginTop: '0.4rem',
            }}
          >
            <div className="qty-control">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span style={{ minWidth: '38px' }}>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="btn btn-volt"
              style={{ flex: 1 }}
              onClick={() => {
                addToQuote({
                  productId: product.id,
                  name: product.name,
                  color: product.colors[selectedColor].name,
                  size: product.sizes[selectedSize],
                  quantity: qty,
                  unitPrice: product.price,
                  image: displayImage,
                  imageFilter: displayFilter,
                  notes: '',
                });
                onClose();
              }}
            >
              <Plus size={16} />
              Add to Bag ({formatINR(qty * activeUnitPrice)})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
