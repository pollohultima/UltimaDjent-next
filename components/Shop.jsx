'use client';

import { useState, useEffect } from 'react';
import { urlFor } from '../lib/sanity.client';
import styles from './Shop.module.css';
import ProductModal from './ProductModal';

const CART_KEY = 'ultima-cart';

function loadCart() {
    if (typeof window === 'undefined') return [];
    try {
        const stored = localStorage.getItem(CART_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
}

export default function Shop({ products }) {
    const [cart,          setCart]          = useState(loadCart);
    const [loading,       setLoading]      = useState(false);
    const [error,         setError]        = useState(null);
    const [activeProduct, setActiveProduct] = useState(null);

    // Persist cart to localStorage on every change
    useEffect(() => {
        try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
    }, [cart]);

    function addToCart(product) {
        setCart((prev) => {
            const key = `${product._id}-${product.selectedSize || 'none'}`;
            const existing = prev.find((i) => i.key === key);
            if (existing) {
                return prev.map((i) => i.key === key ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { key, product, quantity: 1 }];
        });
    }

    function removeFromCart(key) {
        setCart((prev) => prev.filter((i) => i.key !== key));
    }

    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    async function handleCheckout() {
        if (cart.length === 0) return;
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cart.map((i) => ({
                        stripePriceId:  i.product.stripePriceId,
                        title:          i.product.title,
                        selectedSize:   i.product.selectedSize || 'N/A',
                        quantity:       i.quantity,
                    })),
                }),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Something went wrong. Please try again.');
                setLoading(false);
                return;
            }

            // Validate redirect URL — must be a Stripe checkout URL
            if (data.url && data.url.startsWith('https://checkout.stripe.com/')) {
                window.location.href = data.url;
            } else {
                setError('Invalid checkout response. Please try again.');
                setLoading(false);
            }
        } catch {
            setError('Network error. Please check your connection and try again.');
            setLoading(false);
        }
    }

    return (
        <section id="shop" className={styles.shop}>
            <div className={styles.header}>
                <div className="section-label reveal">Merch</div>
                <h2 className="section-title reveal reveal-delay-1">LABEL AS AN<br />ULTIM8</h2>
            </div>

            <div className={styles.grid}>
                {products.map((product, i) => (
                    <div
                        key={product._id}
                        className={`${styles.card} reveal`}
                        style={{ transitionDelay: `${i * 0.1}s` }}
                        onClick={() => setActiveProduct(product)}
                    >
                        {product.tag && (
                            <span className={`${styles.tag} ${product.tag === 'New' ? styles.tagNew : styles.tagSold}`}>
                                {product.tag}
                            </span>
                        )}
                        <div className={styles.imgWrap}>
                            {product.image ? (
                                <img
                                    src={urlFor(product.image).width(600).url()}
                                    alt={product.title}
                                    style={{ width:'100%', height:'100%', objectFit:'cover' }}
                                    className={styles.img}
                                />
                            ) : (
                                <span className={styles.imgPlaceholder}>NO IMAGE</span>
                            )}
                            <div className={styles.viewOverlay}>VIEW DETAILS</div>
                        </div>
                        <div className={styles.info}>
                            <div className={styles.name}>{product.title}</div>
                            <div className={styles.desc}>{product.description}</div>
                            <div className={styles.footer}>
                                <span className={styles.price}>&euro; {product.price}</span>
                                <span className={styles.viewHint}>Click to view &rarr;</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Cart */}
            {cart.length > 0 && (
                <div className={styles.cart} role="region" aria-label="Shopping cart">
                    <div className={styles.cartInner}>
                        <div className={styles.cartTitle}>
                            Cart <span className={styles.cartCount}>{totalItems}</span>
                        </div>
                        <div className={styles.cartItems}>
                            {cart.map((item) => (
                                <div key={item.key} className={styles.cartItem}>
                                    <span>
                                        {item.product.title}
                                        {item.product.selectedSize && <em> &middot; {item.product.selectedSize}</em>}
                                        {' '}&times; {item.quantity}
                                    </span>
                                    <span className={styles.cartItemPrice}>&euro; {(item.product.price * item.quantity).toFixed(2)}</span>
                                    <button
                                        className={styles.cartRemove}
                                        onClick={() => removeFromCart(item.key)}
                                        aria-label={`Remove ${item.product.title} from cart`}
                                    >
                                        &#10005;
                                    </button>
                                </div>
                            ))}
                        </div>

                        {error && (
                            <div className={styles.cartError} role="alert">{error}</div>
                        )}

                        <div className={styles.cartFooter}>
                            <span className={styles.cartTotal}>Total: &euro; {totalPrice.toFixed(2)}</span>
                            <button className="btn-primary" onClick={handleCheckout} disabled={loading}>
                                {loading ? 'Redirecting...' : 'Checkout'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal */}
            {activeProduct && (
                <ProductModal
                    product={activeProduct}
                    onClose={() => setActiveProduct(null)}
                    onAddToCart={addToCart}
                />
            )}
        </section>
    );
}
