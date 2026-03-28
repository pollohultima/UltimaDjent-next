'use client';

import { useState, useEffect, useRef } from 'react';
import { urlFor } from '../lib/sanity.client';
import styles from './ProductModal.module.css';

export default function ProductModal({ product, onClose, onAddToCart }) {
    const [selectedSize,  setSelectedSize]  = useState(null);
    const [activeImg,     setActiveImg]     = useState(0);
    const [sizeError,     setSizeError]     = useState(false);
    const modalRef = useRef(null);

    const allImages = [
        ...(product.image  ? [product.image]  : []),
        ...(product.images ? product.images   : []),
    ];

    // Close on Escape key
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    // Prevent body scroll while modal is open
    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = prev; };
    }, []);

    // Focus trap — keep focus inside the modal
    useEffect(() => {
        const modal = modalRef.current;
        if (!modal) return;
        modal.focus();

        function handleTab(e) {
            if (e.key !== 'Tab') return;
            const focusable = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }

        modal.addEventListener('keydown', handleTab);
        return () => modal.removeEventListener('keydown', handleTab);
    }, []);

    function handleAdd() {
        if (product.sizes?.length > 0 && !selectedSize) {
            setSizeError(true);
            return;
        }
        onAddToCart({ ...product, selectedSize });
        onClose();
    }

    function prevImg() { setActiveImg((i) => (i === 0 ? allImages.length - 1 : i - 1)); }
    function nextImg() { setActiveImg((i) => (i === allImages.length - 1 ? 0 : i + 1)); }

    return (
        <div
            className={styles.backdrop}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={product.title}
        >
            <div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                ref={modalRef}
                tabIndex={-1}
            >
                {/* Close button */}
                <button className={styles.close} onClick={onClose} aria-label="Close">&#10005;</button>

                {/* Left — image gallery */}
                <div className={styles.gallery}>
                    <div className={styles.mainImg}>
                        {allImages[activeImg] && (
                            <img
                                src={urlFor(allImages[activeImg]).width(800).url()}
                                alt={product.title}
                                className={styles.img}
                            />
                        )}
                        {product.tag && (
                            <span className={`${styles.tag} ${product.tag === 'New' ? styles.tagNew : styles.tagSold}`}>
                                {product.tag}
                            </span>
                        )}
                        {allImages.length > 1 && (
                            <>
                                <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prevImg} aria-label="Previous image">&#8249;</button>
                                <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={nextImg} aria-label="Next image">&#8250;</button>
                            </>
                        )}
                    </div>
                    {/* Thumbnails */}
                    {allImages.length > 1 && (
                        <div className={styles.thumbs}>
                            {allImages.map((img, i) => (
                                <button
                                    key={i}
                                    className={`${styles.thumb} ${activeImg === i ? styles.thumbActive : ''}`}
                                    onClick={() => setActiveImg(i)}
                                    aria-label={`View image ${i + 1}`}
                                    aria-current={activeImg === i ? 'true' : undefined}
                                >
                                    <img src={urlFor(img).width(120).url()} alt="" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right — product info */}
                <div className={styles.info}>
                    <div className={styles.label}>Ultima Merch</div>
                    <h2 className={styles.title}>{product.title}</h2>
                    <p className={styles.price}>&euro; {product.price}</p>
                    <p className={styles.desc}>{product.description}</p>

                    {/* Size selector */}
                    {product.sizes?.length > 0 && (
                        <div className={styles.sizeWrap} role="radiogroup" aria-label="Size">
                            <div className={styles.sizeLabel}>
                                Size {sizeError && <span className={styles.sizeError} role="alert">&mdash; please select a size</span>}
                            </div>
                            <div className={styles.sizes}>
                                {product.sizes.map((s) => (
                                    <button
                                        key={s}
                                        className={`${styles.sizeBtn} ${selectedSize === s ? styles.sizeBtnActive : ''}`}
                                        onClick={() => { setSelectedSize(s); setSizeError(false); }}
                                        role="radio"
                                        aria-checked={selectedSize === s}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        className={styles.addBtn}
                        disabled={product.tag === 'Sold Out'}
                        onClick={handleAdd}
                        aria-disabled={product.tag === 'Sold Out'}
                    >
                        {product.tag === 'Sold Out' ? 'Sold Out' : 'Add to Cart'}
                    </button>

                    <p className={styles.hint}>Press ESC or click outside to close</p>
                </div>

            </div>
        </div>
    );
}
