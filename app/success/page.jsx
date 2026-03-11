export default function SuccessPage() {
  return (
    <section style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '2rem', textAlign: 'center', padding: '4rem 2rem' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.4em', color: 'var(--cyan)', textTransform: 'uppercase' }}>
        Payment Confirmed
      </div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 6vw, 4rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1 }}>
        YOU'RE AN<br />
        <span style={{ color: 'var(--cyan)' }}>ULTIM8</span>
      </h1>
      <p style={{ color: 'var(--grey)', fontSize: '0.95rem', maxWidth: '400px', lineHeight: 1.7 }}>
        Order confirmed. You'll receive a confirmation email shortly.
        Thanks for supporting Ultima. 🤘
      </p>
      <a href="/" className="btn-primary">Back to Home</a>
    </section>
  );
}
