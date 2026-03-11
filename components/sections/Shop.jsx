'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './Shop.module.css'

// CartStore — simple in-component state, like a List<CartItem> in C#
// Later you could lift this to React Context for a global cart
function useCart() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i._id === product._id)
      if (existing) {
        // Increment quantity if already in cart
        return prev.map(i => i._id === product._id ? { ...i, quantity: i.quantity + 1 } : i)
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const total     = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0)

  return { cart, addToCart, total, itemCount }
}

export default function Shop({ products }) {
  const { cart, addToCart, total, itemCount } = useCart()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const handleCheckout = async () => {
    if (cart.length === 0) return
    setLoading(true)
    try {
      // Call our Next.js API route — like calling a C# controller from the frontend
      const res  = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      })
      const data = await res.json()
      if (data.url) window.location.href = data.url  // redirect to Stripe
      else setMessage('Something went wrong. Try again.')
    } catch {
      setMessage('Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="shop" className={styles.section}>
      <div className={styles.header}>
        <div className="section-label reveal">Merch</div>
        <h2 className="section-title reveal reveal-delay-1">LABEL AS AN<br />ULTIM8</h2>
      </div>

      {/* Cart summary */}
      {itemCount > 0 && (
        <div className={styles.cartBar}>
          <span className={styles.cartCount}>{itemCount} item{itemCount !== 1 ? 's' : ''} — €{total.toFixed(2)}</span>
          <button className={styles.checkoutBtn} onClick={handleCheckout} disabled={loading}>
            {loading ? 'Redirecting...' : 'Checkout →'}
          </button>
        </div>
      )}

      {message && <p className={styles.message}>{message}</p>}

      <div className={styles.grid}>
        {products.map((product) => (
          <div key={product._id} className={`${styles.card} reveal`}>
            {product.tag && (
              <span className={`${styles.tag} ${product.tag === 'New' ? styles.tagNew : styles.tagSold}`}>
                {product.tag}
              </span>
            )}

            <div className={styles.imgWrap}>
              {product.imageUrl ? (
                <Image src={product.imageUrl} alt={product.title} fill style={{ objectFit: 'cover' }} />
              ) : (
                <span className={styles.noImg}>NO IMAGE</span>
              )}
            </div>

            <div className={styles.info}>
              <div className={styles.name}>{product.title}</div>
              <div className={styles.desc}>{product.description}</div>
              <div className={styles.footer}>
                <span className={styles.price}>€ {product.price}</span>
                <button
                  className={styles.buyBtn}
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
    </section>
  )
}
