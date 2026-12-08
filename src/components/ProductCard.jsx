import { useState } from 'react';
import { Plus, Eye } from 'lucide-react';
import { useQuote } from '../context/quoteStore';
import { formatINR } from '../data/catalog';

export default function ProductCard({ product, onInspect }) {
  const { quoteItems, addToQuote, updateItemQty } = useQuote();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const displayImage = activeColor.image || product.image;
  const displayFilter = activeColor.filter || 'none';
  const bagEntry = quoteItems.find(
    (entry) =>
      entry.productId === product.id &&
      entry.color === activeColor.name &&
      entry.size === selectedSize &&
      !entry.notes
  );
  const bagQty = bagEntry ? bagEntry.quantity : 0;

  return (
    <article className="product-card">
      <div className="product-card-media">
        <img
          src={displayImage}
          alt={`${product.name} in ${activeColor.name}`}
          loading="lazy"
          style={{ filter: displayFilter }}
        />
        <span className="product-card-badge">{product.badge}</span>
        <span className="product-card-spec">{product.shortSpec}</span>
      </div>

      <div className="product-card-body">
        <div className="product-card-top">
          <div>
            <div className="product-card-category">{product.categoryLabel}</div>
            <h3 className="product-card-title">{product.name}</h3>
          </div>
          <div className="product-card-price">
            <strong>{formatINR(product.price)}</strong>
            <span>+ ₹149 shipping</span>
          </div>
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {product.description}
        </p>

        {/* Colorway Picker */}
        <div className="product-card-swatches" aria-label="Select color">
          {product.colors.map((color, idx) => (
            <button
              key={color.name}
              type="button"
              title={color.name}
              aria-label={`Color ${color.name}`}
              aria-pressed={idx === selectedColorIdx}
              onClick={() => setSelectedColorIdx(idx)}
              className={`swatch-btn ${idx === selectedColorIdx ? 'is-selected' : ''}`}
              style={{
                background: `linear-gradient(135deg, ${color.hex} 62%, ${color.accent} 62%)`,
              }}
            />
          ))}
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: '0.25rem' }}>
            {activeColor.name}
          </span>
        </div>

        {/* Size Picker */}
        <div>
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              marginBottom: '0.35rem',
            }}
          >
            Size: <strong>{selectedSize}</strong>
          </div>
          <div className="card-size-row" role="group" aria-label={`Select size for ${product.name}`}>
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                className={`card-size-pill ${selectedSize === size ? 'is-selected' : ''}`}
                onClick={() => setSelectedSize(size)}
                aria-pressed={selectedSize === size}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="product-card-actions">
          {bagQty === 0 ? (
            <button
              type="button"
              className="btn btn-dark btn-sm"
              style={{ flex: 1 }}
              onClick={() =>
                addToQuote(
                  {
                    productId: product.id,
                    name: product.name,
                    color: activeColor.name,
                    size: selectedSize,
                    quantity: 1,
                    unitPrice: product.price,
                    image: displayImage,
                    imageFilter: displayFilter,
                    notes: '',
                  },
                  false
                )
              }
            >
              <Plus size={15} />
              Add to Bag
            </button>
          ) : (
            <div
              className="qty-control"
              style={{ flex: 1, justifyContent: 'space-between', paddingInline: '0.35rem', height: '38px' }}
              aria-label={`Quantity in bag for ${product.name} size ${selectedSize}`}
            >
              <button
                type="button"
                onClick={() => updateItemQty(bagEntry.uid, bagQty - 1)}
                aria-label="Decrease quantity in bag"
              >
                -
              </button>
              <span>{bagQty} in Bag</span>
              <button
                type="button"
                onClick={() => updateItemQty(bagEntry.uid, bagQty + 1)}
                aria-label="Increase quantity in bag"
              >
                +
              </button>
            </div>
          )}

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => onInspect(product)}
            aria-label={`View details for ${product.name}`}
          >
            <Eye size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
