export default function Home() {
  const phoneNumber = "01280 555 014";
  const phoneLink = "tel:+441280555014";

  return (
    <main>
      <div className="demo-banner">Portfolio demonstration site - Windsor Trade Sites</div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Windsor Plumbing and Heating home">
          <span className="brand-mark">W</span>
          <span><strong>Windsor</strong><small>Plumbing &amp; Heating</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#why-us">Why us</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-call" href={phoneLink}>Call now <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Trusted local specialists <span className="eyebrow-line" /></p>
          <h1>Plumbing that keeps <em>life moving.</em></h1>
          <p className="hero-description">Fast, dependable plumbing and heating support for homes and businesses across Windsor and the surrounding area.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Get a free quote <span>↗</span></a>
            <a className="button button-quiet" href={phoneLink}>Call {phoneNumber}</a>
          </div>
          <div className="trust-row"><span className="stars">★★★★★</span><span>Local &nbsp;·&nbsp; Reliable &nbsp;·&nbsp; Fully insured</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a professional plumber at work" role="img">
          <div className="sun-disc" /><div className="pipe pipe-one" /><div className="pipe pipe-two" />
          <div className="toolbox"><span>WP</span><i /><i /><i /></div>
          <div className="art-note"><strong>On call when<br />you need us</strong><span>24 / 7 response</span></div>
        </div>
      </section>

      <section className="service-section section" id="services">
        <div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Good work. No fuss.</h2></div><p>From a dripping tap to a full heating upgrade, practical help from people who care about the finish.</p></div>
        <div className="services-grid">
          <article className="service-card service-featured"><span className="card-number">01</span><span className="service-icon">✦</span><h3>Emergency plumbing</h3><p>Leaks, blockages and burst pipes handled quickly, day or night.</p><a href="#contact" aria-label="Get emergency plumbing help">Explore service ↗</a></article>
          <article className="service-card"><span className="card-number">02</span><span className="service-icon">◒</span><h3>Boiler &amp; heating</h3><p>Repairs, servicing and efficient new installations.</p><a href="#contact" aria-label="Ask about boiler and heating service">Explore service ↗</a></article>
          <article className="service-card"><span className="card-number">03</span><span className="service-icon">⌂</span><h3>Bathrooms</h3><p>Thoughtful installations built around the way you live.</p><a href="#contact" aria-label="Ask about bathroom installations">Explore service ↗</a></article>
          <article className="service-card"><span className="card-number">04</span><span className="service-icon">⌁</span><h3>Leaks &amp; repairs</h3><p>Clear diagnosis and tidy, lasting repairs for your home.</p><a href="#contact" aria-label="Ask about leaks and repairs">Explore service ↗</a></article>
        </div>
      </section>

      <section className="why-section section" id="why-us">
        <div className="why-intro"><p className="eyebrow">Why Windsor</p><h2>The right person<br /><em>for the job.</em></h2><p>We turn up when we say we will, explain what needs doing, and leave things cleaner than we found them.</p></div>
        <div className="benefits-grid"><div><strong>01</strong><h3>Quick response</h3><p>We know small problems can become big ones. We get moving.</p></div><div><strong>02</strong><h3>Local knowledge</h3><p>Serving Windsor and its neighbours with pride.</p></div><div><strong>03</strong><h3>Clear pricing</h3><p>Free quotations and straightforward advice, always.</p></div><div><strong>04</strong><h3>Fully insured</h3><p>Professional work with your peace of mind covered.</p></div></div>
      </section>

      <section className="review-section section" id="reviews"><p className="eyebrow">The word on the street</p><div className="review-content"><span className="quote-mark">“</span><blockquote>Excellent service from the first call. The leak was fixed quickly and everything was left spotless.</blockquote><div className="review-meta"><span className="stars">★★★★★</span><span>Demonstration review · Windsor</span></div></div></section>

      <section className="areas-section section"><div><p className="eyebrow">Proud to cover</p><h2>Windsor &amp; beyond.</h2></div><div className="area-list"><span>Windsor</span><span>Old Windsor</span><span>Datchet</span><span>Egham</span><span>Staines</span><span>Ascot</span></div></section>

      <section className="contact-section section" id="contact"><div className="contact-intro"><p className="eyebrow">Let&apos;s fix it</p><h2>Need a plumber?</h2><p>Tell us a little about the job and we&apos;ll get back to you with a clear, friendly answer.</p><a className="contact-phone" href={phoneLink}><span>Prefer to talk?</span>{phoneNumber} ↗</a></div><form className="contact-form"><div className="form-row"><label>Name<input type="text" placeholder="Your name" /></label><label>Telephone<input type="tel" placeholder="Your number" /></label></div><label>Email address<input type="email" placeholder="you@example.com" /></label><label>Service required<select defaultValue=""><option value="" disabled>Select a service</option><option>Emergency plumbing</option><option>Boiler &amp; heating</option><option>Bathroom installation</option><option>Leaks &amp; repairs</option></select></label><label>Tell us about the job<textarea rows={4} placeholder="A few details about what you need..." /></label><button className="button button-primary" type="button">Request free quote <span>↗</span></button><small>Demo form only. No information is submitted or stored.</small></form></section>

      <footer><a className="brand" href="#top"><span className="brand-mark">W</span><span><strong>Windsor</strong><small>Plumbing &amp; Heating</small></span></a><p>Demonstration website created for portfolio purposes.</p><p>© 2026 Windsor Trade Sites Demo</p></footer>
      <a className="mobile-call" href={phoneLink}>☎ &nbsp; Call now</a>
    </main>
  );
}
