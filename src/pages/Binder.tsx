import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { extruderLines } from '../data/lines';
import { productsByLineCustomer, type Product } from '../data/products';

type Sel = { line?: string | null; customer?: string | null; product?: string | null };

const LS_KEY = 'binder:lastSelection';

export default function Binder() {
  const location = useLocation() as any;

  const [selectedLine, setSelectedLine] = useState<string | null>(null);
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  // Restore from router state OR localStorage on first mount
  useEffect(() => {
    const stateSel: Sel | undefined = location?.state;
    if (stateSel?.line) setSelectedLine(stateSel.line || null);
    if (stateSel?.customer) setSelectedCustomer(stateSel.customer || null);
    // intentionally do NOT auto-apply product so we land at Product step

    if (!stateSel?.line && !stateSel?.customer) {
      try {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) {
          const ls: Sel = JSON.parse(raw);
          if (ls.line) setSelectedLine(ls.line);
          if (ls.customer) setSelectedCustomer(ls.customer);
        }
      } catch {}
    }
    // NOTE: do NOT clear history/state here; we want EOI back nav to work
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist selection as user makes choices
  useEffect(() => {
    const payload: Sel = {
      line: selectedLine,
      customer: selectedCustomer,
      product: selectedProduct,
    };
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(payload));
    } catch {}
  }, [selectedLine, selectedCustomer, selectedProduct]);

  const handleSelectLine = (lineId: string) => {
    setSelectedLine(lineId);
    setSelectedCustomer(null);
    setSelectedProduct(null);
  };

  const handleSelectCustomer = (customerId: string) => {
    setSelectedCustomer(customerId);
    setSelectedProduct(null);
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProduct(productId);
  };

  const handleBack = () => {
    if (selectedProduct) {
      setSelectedProduct(null);
    } else if (selectedCustomer) {
      setSelectedCustomer(null);
    } else if (selectedLine) {
      setSelectedLine(null);
    }
  };

  const line = extruderLines.find((l) => l.id === selectedLine);
  const productsKey = useMemo(
    () => (selectedLine && selectedCustomer ? `${selectedLine}:${selectedCustomer}` : ''),
    [selectedLine, selectedCustomer]
  );
  const products: Product[] = useMemo(
    () => (productsKey ? productsByLineCustomer[productsKey] ?? [] : []),
    [productsKey]
  );

  const skipProducts = selectedLine === 'line2' && selectedCustomer === 'grande';
  const inProductsStep = !!selectedLine && !!selectedCustomer && !skipProducts && !selectedProduct;
  const inEOIStep = !!selectedLine && !!selectedCustomer && (skipProducts || !!selectedProduct);

  return (
    <section className="binder-center">
      <div className="binder-panel">
        <header className="binder-hero">
          <h1 className="binder-title">EOI Binder</h1>
          <p className="binder-subtitle">
            Pick an <strong>Extruder Line</strong>, then choose the <strong>Customer</strong>
            {!skipProducts && ' and Product'}.
          </p>
        </header>

        {/* Step 1 — Lines */}
        {!selectedLine && (
          <div className="binder-step">
            <h2 className="binder-step-title">Select Extruder Line</h2>
            <div className="line-card-grid">
              <div
                className="line-card"
                style={{ backgroundImage: 'url(/images/line1-bg.jpg)' }}
                onClick={() => handleSelectLine('line1')}
              >
                <div className="line-overlay"><h3>Line One</h3></div>
              </div>
              <div
                className="line-card"
                style={{ backgroundImage: 'url(/images/line2-bg.jpg)' }}
                onClick={() => handleSelectLine('line2')}
              >
                <div className="line-overlay"><h3>Line Two</h3></div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2 — Customers */}
        {selectedLine && !selectedCustomer && (
          <div className="binder-step">
            <h2 className="binder-step-title">Select Customer for {line?.name}</h2>
            <div className="binder-choice-vertical">
              {line?.customers.map((c) => (
                <button
                  key={c.id}
                  className="btn-choice"
                  onClick={() => handleSelectCustomer(c.id)}
                >
                  <span className="btn-icon" aria-hidden>📁</span>
                  {c.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 — Products (unless skipping) */}
        {inProductsStep && (
          <div className="binder-step">
            <h2 className="binder-step-title">
              Select Product — {line?.name}{' '}
              <span aria-hidden>•</span>{' '}
              {line?.customers.find((c) => c.id === selectedCustomer)?.name}
            </h2>
            {products.length > 0 ? (
              <div className="binder-choice-vertical">
                {products.map((p) => (
                  <button
                    key={p.id}
                    className="btn-choice"
                    onClick={() => handleSelectProduct(p.id)}
                  >
                    <span className="btn-icon" aria-hidden>📦</span>
                    {p.name}
                  </button>
                ))}
              </div>
            ) : (
              <p className="binder-next" role="status">
                No products listed for this customer. Continue to EOI.
              </p>
            )}
          </div>
        )}

        {/* Step 4 — EOI (final) */}
        {inEOIStep && (
          <div className="binder-step">
            <h2 className="binder-step-title">
              EOI — {line?.name}{' '}
              <span aria-hidden>•</span>{' '}
              {line?.customers.find((c) => c.id === selectedCustomer)?.name}
              {selectedProduct && (
                <>
                  {' '}<span aria-hidden>•</span>{' '}
                  {products.find((p) => p.id === selectedProduct)?.name}
                </>
              )}
            </h2>
            <p className="binder-next">Open the EOI document to view or edit.</p>

            <div className="binder-actions-compact" style={{ marginTop: '.5rem' }}>
              <Link
                to="/eoi/eoi-extruder-op-info"
                state={{ line: selectedLine, customer: selectedCustomer, product: selectedProduct }}
                className="btn-choice"
                style={{ textDecoration: 'none' }}
              >
                Open EOI
              </Link>
            </div>
          </div>
        )}

        {/* Unified Back button */}
        {(selectedLine || selectedCustomer || selectedProduct) && (
          <div className="binder-actions-compact">
            <button className="btn-link" onClick={handleBack}>
              ← Back
            </button>
          </div>
        )}
      </div>
    </section>
  );
}