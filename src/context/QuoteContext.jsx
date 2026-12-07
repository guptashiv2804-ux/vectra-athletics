import { useState } from 'react';
import { QuoteContext } from './quoteStore';
import { SHIPPING_FEE } from '../data/catalog';

export function QuoteProvider({ children }) {
  const [quoteItems, setQuoteItems] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customDraft, setCustomDraft] = useState(null);

  const addToQuote = (item, openDrawer = true) => {
    setQuoteItems((prev) => {
      const existingIdx = prev.findIndex(
        (entry) =>
          entry.productId === item.productId &&
          entry.color === item.color &&
          entry.size === item.size &&
          entry.notes === item.notes
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + item.quantity,
        };
        return updated;
      }
      return [...prev, { ...item, uid: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}` }];
    });
    if (openDrawer) {
      setDrawerOpen(true);
    }
  };

  const updateItemQty = (uid, nextQty) => {
    if (nextQty <= 0) {
      removeItem(uid);
      return;
    }
    setQuoteItems((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, quantity: nextQty } : item))
    );
  };

  const removeItem = (uid) => {
    setQuoteItems((prev) => prev.filter((item) => item.uid !== uid));
  };

  const clearQuote = () => setQuoteItems([]);

  const totalUnits = quoteItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = quoteItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const shippingFee = quoteItems.length > 0 ? SHIPPING_FEE : 0;
  const estimatedTotal = subtotal + shippingFee;

  return (
    <QuoteContext.Provider
      value={{
        quoteItems,
        drawerOpen,
        setDrawerOpen,
        addToQuote,
        updateItemQty,
        removeItem,
        clearQuote,
        totalUnits,
        subtotal,
        shippingFee,
        estimatedTotal,
        customDraft,
        setCustomDraft,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}
