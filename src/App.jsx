import React from 'react';
import CanvasSequence from './CanvasSequence';

// Static imports — Vite resolves these reliably at build/dev time
import sakura from './assets/sakura.png';
import logo from './assets/LOGO.jpg';
import img1 from './assets/images/image1.jpg';
import img2 from './assets/images/image2.jpg';
import img3 from './assets/images/image3.jpg';
import img4 from './assets/images/image4.jpg';
import img5 from './assets/images/image5.jpg';
import img6 from './assets/images/image6.jpg';
import img7 from './assets/images/image7.jpg';

const REVIEWS = [
  {
    name: "Sarah M.",
    initial: "S",
    color: "#e8829a",
    stars: 5,
    date: "March 2025",
    text: "Absolutely incredible fusion experience. The Dragon Roll was one of the best I've ever had — perfectly balanced flavours and beautifully presented. Staff were so warm and welcoming. Will definitely come back every time I'm in Fernie!",
  },
  {
    name: "James T.",
    initial: "J",
    color: "#7b68ee",
    stars: 5,
    date: "February 2025",
    text: "Hidden gem in Fernie. The Korean BBQ options alongside classic Japanese rolls is a brilliant combo. The atmosphere is cozy and the service was fast even on a busy Friday night. The Bibimbap was exceptional.",
  },
  {
    name: "Emily R.",
    initial: "E",
    color: "#5fb3a1",
    stars: 5,
    date: "January 2025",
    text: "Sushiwood is a must-visit. The sakura-inspired decor is beautiful and the food quality is seriously impressive for a mountain town. Tried the Spicy Tuna and Korean Fried Chicken — both outstanding. Very reasonably priced.",
  },
  {
    name: "David L.",
    initial: "D",
    color: "#e8a87c",
    stars: 5,
    date: "December 2024",
    text: "Best sushi I've had outside of Vancouver honestly. The chefs clearly take pride in their craft. The tempura was light and crispy, and the miso soup was rich and authentic. Great spot to unwind after a ski day.",
  },
  {
    name: "Natalie K.",
    initial: "N",
    color: "#9b88e8",
    stars: 5,
    date: "April 2025",
    text: "A wonderful dining experience. The fusion concept works brilliantly — Korean soul and Japanese precision come together perfectly on every plate. I had the Dynamite Roll and Japchae, highly recommend both. Ambiance is fantastic.",
  },
  {
    name: "Chris B.",
    initial: "C",
    color: "#6db6e8",
    stars: 4,
    date: "March 2025",
    text: "Great quality ingredients and creative menu. Service was friendly. The only tiny note is waiting times during peak hours — but it's worth the wait. The volcano rolls are truly special. Can't wait to try the Nelson location.",
  },
];

const MENU_ITEMS = [
  {
    img: img1,
    tag: "Signature Roll",
    title: "Dragon Roll",
    desc: "Shrimp tempura, cucumber, topped with avocado & eel sauce.",
  },
  {
    img: img2,
    tag: "Korean Favourite",
    title: "Bibimbap Bowl",
    desc: "Stone-pot rice with seasoned vegetables, gochujang & egg.",
  },
  {
    img: img3,
    tag: "Chef's Pick",
    title: "Volcano Roll",
    desc: "Spicy salmon inside, baked scallop & tobiko on top.",
  },
  {
    img: img4,
    tag: "Plato Especial",
    title: "Korean BBQ Combo",
    desc: "Marinated Bulgogi & Galbi with banchan and steamed rice.",
  },
  {
    img: img5,
    tag: "Sashimi",
    title: "Sashimi Platter",
    desc: "Premium cuts of salmon, tuna & yellowtail, served with wasabi.",
  },
  {
    img: img6,
    tag: "Appetizer",
    title: "Tempura Basket",
    desc: "Lightly battered shrimp & vegetables with dipping sauce.",
  },
  {
    img: img7,
    tag: "Fusion Special",
    title: "Spicy Tuna Roll",
    desc: "Fresh tuna, sriracha mayo, cucumber & sesame seeds.",
  },
];

function StarRow({ count }) {
  return (
    <div className="stars">
      {"★".repeat(count)}{"☆".repeat(5 - count)}
    </div>
  );
}

function App() {
  return (
    <>
      {/* ── HEADER ── */}
      <header>
        <div className="logo">
          <a href="/"><img src={logo} alt="Sushiwood Logo" /></a>
        </div>
        <nav className="links">
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#reviews">Reviews</a>
          <a href="#locations">Locations</a>
          <a href="#contact">Contact</a>
        </nav>
        <nav className="actions">
          <a href="tel:7785195255" className="btn btn-outline">RESERVATIONS</a>
          <button className="btn btn-primary">ORDER ONLINE</button>
        </nav>
      </header>

      {/* ── HERO (Sticky Scroll Animation) ── */}
      <div style={{ height: '300vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', width: '100vw', overflow: 'hidden' }}>

          {/* Background canvas */}
          <div className="canvas-container">
            <CanvasSequence />
          </div>

          {/* Sakura floating decoration */}
          <img src={sakura} alt="" className="sakura-deco top-right" />
          <img src={sakura} alt="" className="sakura-deco bottom-left" />

          {/* Dark overlay */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: 3,
            background: 'linear-gradient(to bottom, rgba(8,8,16,0.45) 0%, rgba(8,8,16,0.65) 100%)'
          }} />

          {/* Hero text */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: 4,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <div className="hero-content">
              <p className="pretitle">Korean & Japanese Restaurant · Fernie · Nelson · Castlegar</p>
              <h1>Sushi<span className="accent">wood</span></h1>
              <p className="subtitle">
                A culinary haven where the precision of Japan meets the bold soul of Korea.
                Fresh ingredients, rich traditions, unforgettable flavours.
              </p>
              <div className="hero-actions">
                <button className="btn btn-primary btn-large">ORDER ONLINE</button>
                <a href="#menu" className="btn btn-outline btn-large">EXPLORE MENU</a>
              </div>

              {/* Scroll indicator */}
              <div style={{ marginTop: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.6 }}>
                <span style={{ fontSize: '0.7rem', letterSpacing: '3px', textTransform: 'uppercase', color: '#fff', marginBottom: '0.5rem' }}>Scroll</span>
                <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, white, transparent)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT BELOW HERO ── */}
      <div className="layout">

        {/* ── ABOUT ── */}
        <section className="section" id="about">
          <div className="section-inner">
            <div className="about-grid">

              <div>
                <p className="section-tag">Our Story</p>
                <h2 className="section-title">Where Two Culinary<br/>Worlds Become One</h2>
                <div className="divider" />
                <p className="section-subtitle">
                  Born in the heart of the Canadian Rockies, Sushiwood was founded with a single vision — 
                  to bring together the delicate artistry of Japanese sushi and the vibrant, spice-laden 
                  traditions of Korean cuisine, all under one roof.
                </p>

                <div className="about-values">
                  <div className="value-item">
                    <span className="value-icon">🌸</span>
                    <div>
                      <h4>Our Vision</h4>
                      <p>To be a culinary haven where diversity is celebrated and boundaries are pushed beyond limits.</p>
                    </div>
                  </div>
                  <div className="value-item">
                    <span className="value-icon">🍣</span>
                    <div>
                      <h4>Our Mission</h4>
                      <p>A culinary journey that delights the senses, fosters cultural appreciation, and brings communities together.</p>
                    </div>
                  </div>
                  <div className="value-item">
                    <span className="value-icon">🔥</span>
                    <div>
                      <h4>Our Values</h4>
                      <p>Authentic ingredients, bold flavours, and warm hospitality — served every single day.</p>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="stats-row" style={{ marginTop: '3rem' }}>
                  <div className="stat-item">
                    <div className="stat-number">3</div>
                    <div className="stat-label">Locations</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">4.7★</div>
                    <div className="stat-label">Google Rating</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">200+</div>
                    <div className="stat-label">Happy Reviews</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">7+</div>
                    <div className="stat-label">Years Open</div>
                  </div>
                </div>
              </div>

              {/* Collage */}
              <div className="about-img-collage">
                <img src={img3} alt="Sushiwood dish" className="collage-img collage-img-1" />
                <img src={img6} alt="Sushiwood ambiance" className="collage-img collage-img-2" />
                <img src={sakura} alt="" className="collage-sakura" />
              </div>

            </div>
          </div>
        </section>

        {/* ── MENU ── */}
        <section className="section bg-alt" id="menu">
          <div className="section-inner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <p className="section-tag">Our Kitchen</p>
                <h2 className="section-title">Signature Dishes</h2>
              </div>
              <button className="btn btn-outline">Full Menu →</button>
            </div>
            <div className="divider" />

            {/* Sakura separator */}
            <div className="sakura-separator">
              <img src={sakura} alt="" />
              <hr />
              <img src={sakura} alt="" />
              <hr />
              <img src={sakura} alt="" />
            </div>

            <div className="menu-grid">
              {MENU_ITEMS.map((item, i) => (
                <div className="menu-card" key={i}>
                  <img src={item.img} alt={item.title} />
                  <div className="menu-card-body">
                    <div className="menu-tag">{item.tag}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── REVIEWS ── */}
        <section className="section" id="reviews" style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Background sakura */}
          <img src={sakura} alt="" style={{
            position: 'absolute', right: '-80px', top: '5%',
            width: '350px', opacity: 0.05, pointerEvents: 'none'
          }} />
          <img src={sakura} alt="" style={{
            position: 'absolute', left: '-80px', bottom: '10%',
            width: 280, opacity: 0.05, pointerEvents: 'none', transform: 'scaleX(-1)'
          }} />

          <div className="section-inner">
            <p className="section-tag">What People Say</p>
            <h2 className="section-title">Guest Experiences</h2>
            <div className="divider" />

            <div className="rating-badge">
              <div className="stars" style={{ fontSize: '0.9rem' }}>★★★★★</div>
              <span className="score">4.7</span>
              <div className="label">Overall on Google<br/><span style={{ color: 'var(--sakura)' }}>200+ reviews · Fernie</span></div>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((r, i) => (
                <div className="review-card" key={i}>
                  <div className="review-header">
                    <div className="reviewer-avatar" style={{ background: r.color }}>
                      {r.initial}
                    </div>
                    <div>
                      <div className="reviewer-name">{r.name}</div>
                      <div className="reviewer-date">{r.date}</div>
                    </div>
                    <div style={{ marginLeft: 'auto' }}>
                      <StarRow count={r.stars} />
                    </div>
                  </div>
                  <p className="review-text">{r.text}</p>
                </div>
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '3rem' }}>
              <a
                href="https://www.google.com/maps/place/Sushiwood+Fernie/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                See All Reviews on Google →
              </a>
            </div>
          </div>
        </section>

        {/* ── LOCATIONS ── */}
        <section className="section bg-alt" id="locations">
          <div className="section-inner">
            <p className="section-tag">Find Us</p>
            <h2 className="section-title">Three Locations Across BC</h2>
            <div className="divider" />
            <p className="section-subtitle" style={{ marginBottom: '0' }}>
              From the ski slopes of Fernie to the shores of Nelson and the river valleys of Castlegar — 
              Sushiwood brings the same warmth and quality wherever you are in British Columbia.
            </p>

            <div className="locations-grid">
              
              <div className="location-card">
                <div className="location-badge">Now Open</div>
                <h3>Fernie</h3>
                <p>📍 A-1221 7th Ave<br />Fernie, BC, V0B 1M0</p>
                <p>📞 <a href="tel:7785195255" style={{ color: 'var(--sakura)' }}>(778) 519-5255</a></p>
                <p>✉️ <a href="mailto:sushiwoodinfo@gmail.com" style={{ color: 'var(--text-muted)' }}>sushiwoodinfo@gmail.com</a></p>
                <div className="location-hours">
                  <p>Mon – Thu <span>11:30 AM – 10:00 PM</span></p>
                  <p>Friday <span>11:30 AM – 10:00 PM</span></p>
                  <p>Sat – Sun <span>11:30 AM – 10:00 PM</span></p>
                </div>
                <a href="https://www.google.com/maps/place/Sushiwood+Fernie/" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Get Directions</a>
              </div>

              <div className="location-card">
                <div className="location-badge">Now Open</div>
                <h3>Nelson</h3>
                <p>📍 702 Vernon St<br />Nelson, BC, V1L 4G2</p>
                <p>📞 <a href="tel:7785195255" style={{ color: 'var(--sakura)' }}>(778) 519-5255</a></p>
                <p>✉️ <a href="mailto:sushiwoodinfo@gmail.com" style={{ color: 'var(--text-muted)' }}>sushiwoodinfo@gmail.com</a></p>
                <div className="location-hours">
                  <p>Mon – Thu <span>11:30 AM – 10:00 PM</span></p>
                  <p>Friday <span>11:30 AM – 10:00 PM</span></p>
                  <p>Sat – Sun <span>11:30 AM – 10:00 PM</span></p>
                </div>
                <a href="https://sushiwood.com/nelson" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Get Directions</a>
              </div>

              <div className="location-card">
                <div className="location-badge">Now Open</div>
                <h3>Castlegar</h3>
                <p>📍 Columbia Ave<br />Castlegar, BC, V1N 1A9</p>
                <p>📞 <a href="tel:7785195255" style={{ color: 'var(--sakura)' }}>(778) 519-5255</a></p>
                <p>✉️ <a href="mailto:sushiwoodinfo@gmail.com" style={{ color: 'var(--text-muted)' }}>sushiwoodinfo@gmail.com</a></p>
                <div className="location-hours">
                  <p>Mon – Thu <span>11:30 AM – 10:00 PM</span></p>
                  <p>Friday <span>11:30 AM – 10:00 PM</span></p>
                  <p>Sat – Sun <span>11:30 AM – 10:00 PM</span></p>
                </div>
                <a href="https://sushiwood.com/castlegar" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Get Directions</a>
              </div>

            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer id="contact">
          <div className="footer-grid">
            <div className="footer-logo">
              <img src={logo} alt="Sushiwood" />
              <p className="footer-tagline">
                Korean & Japanese cuisine born in the Canadian Rockies. 
                Crafting unforgettable dining experiences since 2018.
              </p>
              <img src={sakura} alt="" style={{ height: '40px', opacity: 0.2 }} />
            </div>

            <div className="footer-col">
              <h4>Navigate</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#reviews">Reviews</a></li>
                <li><a href="#locations">Locations</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Locations</h4>
              <ul>
                <li><a href="https://sushiwood.com/">Fernie, BC</a></li>
                <li><a href="https://sushiwood.com/nelson">Nelson, BC</a></li>
                <li><a href="https://sushiwood.com/castlegar">Castlegar, BC</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <ul>
                <li><a href="tel:7785195255">(778) 519-5255</a></li>
                <li><a href="mailto:sushiwoodinfo@gmail.com">Email Us</a></li>
                <li><a href="https://www.google.com/maps/place/Sushiwood+Fernie/" target="_blank" rel="noopener noreferrer">Google Maps</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-row-bottom">
            <span>© 2026 SushiWood. All Rights Reserved.</span>
            <span style={{ color: '#555' }}>Developed for showcase purposes.</span>
          </div>
        </footer>

      </div>
    </>
  );
}

export default App;
