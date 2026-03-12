'use client';

import { useState } from 'react';
import { urlFor } from '../lib/sanity.client';
import styles from './Shop.module.css';
import ProductModal from './ProductModal';

export default function Shop({ products }) {
    const [cart,         setCart]         = useState([]);
    const [loading,      setLoading]      = useState(false);
    const [activeProduct, setActiveProduct] = useState(null); // ← which product is open

    function addToCart(product) {
        setCart((prev) => {
            // Use _id + selectedSize as unique key — same product, different size = different cart entry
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
            const { url, error } = await res.json();
            if (url) window.location.href = url;
            else { console.error(error); setLoading(false); }
        } catch (err) {
            console.error(err);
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
                        onClick={() => setActiveProduct(product)} // ← open modal on click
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
                                <span className={styles.price}>€ {product.price}</span>
                                <span className={styles.viewHint}>Click to view →</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Cart */}
            {cart.length > 0 && (
                <div className={styles.cart}>
                    <div className={styles.cartInner}>
                        <div className={styles.cartTitle}>
                            Cart <span className={styles.cartCount}>{totalItems}</span>
                        </div>
                        <div className={styles.cartItems}>
                            {cart.map((item) => (
                                <div key={item.key} className={styles.cartItem}>
                  <span>
                    {item.product.title}
                      {item.product.selectedSize && <em> · {item.product.selectedSize}</em>}
                      {' '}× {item.quantity}
                  </span>
                                    <span className={styles.cartItemPrice}>€ {(item.product.price * item.quantity).toFixed(2)}</span>
                                    <button className={styles.cartRemove} onClick={() => removeFromCart(item.key)}>✕</button>
                                </div>
                            ))}
                        </div>
                        <div className={styles.cartFooter}>
                            <span className={styles.cartTotal}>Total: € {totalPrice.toFixed(2)}</span>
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