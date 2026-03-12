'use client';

import { useState, useEffect } from 'react';
import { urlFor } from '../lib/sanity.client';
import styles from './ProductModal.module.css';

export default function ProductModal({ product, onClose, onAddToCart }) {
    const [selectedSize,  setSelectedSize]  = useState(null);
    const [activeImg,     setActiveImg]     = useState(0);
    const [sizeError,     setSizeError]     = useState(false);

    // Build full image array — main image + additional images
    const allImages = [
        ...(product.image  ? [product.image]  : []),
        ...(product.images ? product.images   : []),
    ];

    // Close on Escape key — like handling KeyDown in Blazor
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    // Prevent body scroll while modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    function handleAdd() {
        if (product.sizes?.length > 0 && !selectedSize) {
            setSizeError(true);
            return;
        }
        onAddToCart({ ...product, selectedSize });
        onClose();
        
        
    }

    // Add this function inside the component, after activeImg state:
    function prevImg() { setActiveImg((i) => (i === 0 ? allImages.length - 1 : i - 1)); }
    function nextImg() { setActiveImg((i) => (i === allImages.length - 1 ? 0 : i + 1)); }

    return (
        <div className={styles.backdrop} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

                {/* Close button */}
                <button className={styles.close} onClick={onClose}>✕</button>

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
                                <button className={`${styles.arrow} ${styles.arrowLeft}`}  onClick={prevImg}>‹</button>
                                <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={nextImg}>›</button>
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
                                >
                                    <img src={urlFor(img).width(120).url()} alt={`View ${i + 1}`} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Right — product info */}
                <div className={styles.info}>
                    <div className={styles.label}>Ultima Merch</div>
                    <h2 className={styles.title}>{product.title}</h2>
                    <p className={styles.price}>€ {product.price}</p>
                    <p className={styles.desc}>{product.description}</p>

                    {/* Size selector */}
                    {product.sizes?.length > 0 && (
                        <div className={styles.sizeWrap}>
                            <div className={styles.sizeLabel}>
                                Size {sizeError && <span className={styles.sizeError}>— please select a size</span>}
                            </div>
                            <div className={styles.sizes}>
                                {product.sizes.map((s) => (
                                    <button
                                        key={s}
                                        className={`${styles.sizeBtn} ${selectedSize === s ? styles.sizeBtnActive : ''}`}
                                        onClick={() => { setSelectedSize(s); setSizeError(false); }}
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
                    >
                        {product.tag === 'Sold Out' ? 'Sold Out' : 'Add to Cart'}
                    </button>

                    <p className={styles.hint}>Press ESC or click outside to close</p>
                </div>

            </div>
        </div>
    );
}