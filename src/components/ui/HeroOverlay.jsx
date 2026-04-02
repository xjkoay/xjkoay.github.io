export default function HeroOverlay() {
  return (
    <section className="hero" id="hero-section">
      <h1 className="hero-name">KOAY XIAN JING</h1>
      <p className="hero-subtitle">Founder & CEO of QuarkX</p>
      <p className="hero-tagline">
        <strong>Cambridge-educated</strong> polymath turning AI ambitions into{' '}
        <strong>production reality</strong>. From quantum chemistry to autonomous agents,
        from oil paintings to quantitative trading — scroll to explore the many facets
        of who I am.
      </p>
      <div className="scroll-indicator">
        <span>Scroll or use arrow keys</span>
        <div className="scroll-arrow" />
      </div>
      
      {/* Keyboard hint */}
      <div style={{
        position: 'absolute',
        bottom: '8rem',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.65rem',
        color: 'var(--text-muted)',
        opacity: 0.7,
        letterSpacing: '0.1em',
      }}>
        Press <kbd style={{
          background: 'rgba(212, 168, 67, 0.2)',
          padding: '0.2rem 0.5rem',
          borderRadius: '4px',
          border: '1px solid rgba(212, 168, 67, 0.3)',
          margin: '0 0.25rem',
        }}>↑</kbd> <kbd style={{
          background: 'rgba(212, 168, 67, 0.2)',
          padding: '0.2rem 0.5rem',
          borderRadius: '4px',
          border: '1px solid rgba(212, 168, 67, 0.3)',
          margin: '0 0.25rem',
        }}>↓</kbd> to navigate
      </div>
    </section>
  )
}
