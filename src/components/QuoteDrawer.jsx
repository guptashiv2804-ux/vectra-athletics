import { useNavigate } from 'react-router-dom';
import { X, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useQuote } from '../context/quoteStore';
import { formatINR } from '../data/catalog';

export default function QuoteDrawer() {
  const {
    quoteItems,
    drawerOpen,
    setDrawerOpen,
    updateItemQty,
    removeItem,
    totalUnits,
    subtotal,
    shippingFee,
    estimatedTotal,
  } = useQuote();
  const navigate = useNavigate();

  if (!drawerOpen) return null;

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag"
      onClick={() => setDrawerOpen(false)}
    >
      <aside className="quote-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="eyebrow">Order Summary</span>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.35rem',
                fontWeight: 700,
                marginTop: '0.2rem',
              }}
            >
              Your Bag ({totalUnits} {totalUnits === 1 ? 'item' : 'items'})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close bag"
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid var(--border-light)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {quoteItems.length === 0 ? (
            <div
              style={{
                margin: 'auto',
                textAlign: 'center',
                maxWidth: '28ch',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.9rem',
              }}
            >
              <ShoppingBag size={40} color="var(--text-muted)" />
              <p style={{ color: 'var(--text-secondary)' }}>
                Your bag is empty. Pick your size and add any item to get started.
              </p>
              <button
                type="button"
                className="btn btn-dark btn-sm"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate('/products');
                }}
              >
                Shop Sportswear
              </button>
            </div>
          ) : (
            quoteItems.map((item) => (
              <div key={item.uid} className="drawer-item">
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ filter: item.imageFilter || 'none' }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.98rem',
                          fontWeight: 700,
                        }}
                      >
                        {item.name}
                      </h3>
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        Size: <strong>{item.size || 'M'}</strong> · {item.color}
                      </p>
                      {item.notes && (
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {item.notes}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.uid)}
                      aria-label={`Remove ${item.name}`}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: '0.35rem',
                    }}
                  >
                    <div className="qty-control">
                      <button
                        type="button"
                        onClick={() => updateItemQty(item.uid, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateItemQty(item.uid, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                    <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>
                      {formatINR(item.quantity * item.unitPrice)}
                    </strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {quoteItems.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                <span>{formatINR(shippingFee)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.45rem',
                  borderTop: '1px solid var(--border-light)',
                }}
              >
                <span style={{ fontWeight: 600 }}>Total</span>
                <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.45rem' }}>
                  {formatINR(estimatedTotal)}
                </strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-volt"
              onClick={() => {
                setDrawerOpen(false);
                navigate('/contact');
              }}
            >
              Complete Order / Inquiry
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
