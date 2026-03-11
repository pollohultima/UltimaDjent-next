'use client';

import { useState } from 'react';
import Image from 'next/image';
import { urlFor } from '../lib/sanity.client';
import styles from './Shop.module.css';

export default function Shop({ products }) {
    const [cart, setCart] = useState([]);

    function addToCart(product) {
        setCart((prev) => {
            const existing = prev.find((i) => i.product._id === product._id);
            if (existing) {
                return prev.map((i) =>
                    i.product._id === product._id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prev, { product, quantity: 1 }];
        });
    }

    function removeFromCart(productId) {
        setCart((prev) => prev.filter((i) => i.product._id !== productId));
    }

    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    return (
        <section id="shop" className={styles.shop}>
            <div className={styles.header}>
                <div className="section-label reveal">Merch</div>
                <h2 className="section-title reveal reveal-delay-1">LABEL AS AN<br />ULTIM8</h2>
            </div>

            <div className={styles.grid}>
                {products.map((product, i) => (
                    <div key={product._id} className={`${styles.card} reveal`} style={{ transitionDelay: `${i * 0.1}s` }}>
                        {product.tag && (
                            <span className={`${styles.tag} ${product.tag === 'New' ? styles.tagNew : styles.tagSold}`}>
                {product.tag}
              </span>
                        )}
                        <div className={styles.imgWrap}>
                            {product.image ? (
                                <Image
                                    src={urlFor(product.image).width(600).url()}
                                    alt={product.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                    className={styles.img}
                                />
                            ) : (
                                <span className={styles.imgPlaceholder}>NO IMAGE</span>
                            )}
                        </div>
                        <div className={styles.info}>
                            <div className={styles.name}>{product.title}</div>
                            <div className={styles.desc}>{product.description}</div>
                            <div className={styles.footer}>
                                <span className={styles.price}>€ {product.price}</span>
                                <button
                                    className={styles.buy}
                                    disabled={product.tag === 'Sold Out'}
                                    onClick={() => addToCart(product)}
                                >
                                    {product.tag === 'Sold Out' ? 'Sold Out' : 'Add to Cart'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {cart.length > 0 && (
                <div className={styles.cart}>
                    <div className={styles.cartInner}>
                        <div className={styles.cartTitle}>
                            Cart <span className={styles.cartCount}>{totalItems}</span>
                        </div>
                        <div className={styles.cartItems}>
                            {cart.map((item) => (
                                <div key={item.product._id} className={styles.cartItem}>
                                    <span>{item.product.title} × {item.quantity}</span>
                                    <span className={styles.cartItemPrice}>€ {(item.product.price * item.quantity).toFixed(2)}</span>
                                    <button className={styles.cartRemove} onClick={() => removeFromCart(item.product._id)}>✕</button>
                                </div>
                            ))}
                        </div>
                        <div className={styles.cartFooter}>
                            <span className={styles.cartTotal}>Total: € {totalPrice.toFixed(2)}</span>
                            <button className="btn-primary" onClick={() => alert('Stripe coming soon! 🤘')}>
                                Checkout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}