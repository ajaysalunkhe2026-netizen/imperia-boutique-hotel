const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\\D/g, "");
const bookingLink = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I would like to enquire about a stay at Imperia Boutique Hotel.")}`
  : "#contact";

const features = [
  { number: "01", title: "A considered stay", copy: "Comfort-led rooms designed to make every arrival feel effortless." },
  { number: "02", title: "Room to unwind", copy: "Choose a welcoming Deluxe Room or a more spacious Suite." },
  { number: "03", title: "A connected address", copy: "Located in Rabale, along the Thane–Belapur Road, Navi Mumbai." },
];

const amenities = ["Complimentary Wi-Fi", "Air conditioning", "In-room dining", "King-size bed", "Work desk", "Tea & coffee kettle"];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Imperia Boutique Hotel home">
          <span className="brand-mark">I</span>
          <span className="brand-name">IMPERIA <small>BOUTIQUE HOTEL</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#rooms">Rooms</a>
          <a href="#location">Location</a>
        </nav>
        <a className="header-cta" href={bookingLink}>Enquire <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-grain" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> RABALE · NAVI MUMBAI</p>
          <h1>Stay a little<br /><em>more beautifully.</em></h1>
          <p className="hero-intro">A thoughtful address for unhurried comfort, warm hospitality and moments that feel entirely your own.</p>
          <div className="hero-actions">
            <a className="button button-gold" href={bookingLink}>Enquire about a stay <span>↗</span></a>
            <a className="text-link" href="#rooms">Discover our rooms <span>↓</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Hotel photography to be added">
          <div className="art-frame">
            <div className="art-sun" />
            <div className="art-arch"><div className="art-inner" /></div>
            <div className="art-caption"><span>THE IMPERIA EXPERIENCE</span><span>01 / 03</span></div>
          </div>
          <p className="image-note">A glimpse of your stay <span>— photography coming soon</span></p>
        </div>
        <div className="hero-index">01 <span>/</span> 03</div>
      </section>

      <section className="intro section-wrap" id="experience">
        <div className="section-kicker">THE ART OF A GOOD STAY</div>
        <div className="intro-content">
          <h2>Comfort is not an extra.<br /><em>It is the whole experience.</em></h2>
          <p>At Imperia Boutique Hotel, every stay begins with the essentials done thoughtfully: welcoming spaces, considered comforts and the freedom to make the most of your time in Navi Mumbai.</p>
        </div>
        <div className="feature-grid">
          {features.map((item) => (
            <article className="feature" key={item.number}>
              <span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rooms-section" id="rooms">
        <div className="section-wrap">
          <div className="rooms-heading">
            <div><div className="section-kicker">REST, YOUR WAY</div><h2>Spaces to call<br /><em>your own.</em></h2></div>
            <p>Find the room that fits your rhythm. Each category is designed around the comfort you need and the details that make a stay feel easy.</p>
          </div>
          <div className="room-grid">
            <article className="room-card">
              <div className="room-visual deluxe-visual"><span className="visual-label">THE ESSENTIALS, ELEVATED</span><div className="visual-shape" /></div>
              <div className="room-info"><div><span className="room-type">01 / DELUXE</span><h3>Deluxe Room</h3></div><span className="room-size">220 SQ FT</span></div>
              <p>A calming city-view retreat with a king bed and the everyday comforts thoughtfully within reach.</p>
              <a href={bookingLink}>Enquire about this room <span>↗</span></a>
            </article>
            <article className="room-card">
              <div className="room-visual suite-visual"><span className="visual-label">SPACE TO SLOW DOWN</span><div className="visual-shape" /></div>
              <div className="room-info"><div><span className="room-type">02 / SUITE</span><h3>Suite Room</h3></div><span className="room-size">350 SQ FT</span></div>
              <p>More room to settle in, with a separate living area, king bed and a little extra space to unwind.</p>
              <a href={bookingLink}>Enquire about this room <span>↗</span></a>
            </article>
          </div>
          <div className="amenities"><span className="section-kicker">THOUGHTFUL COMFORTS</span><div>{amenities.map((item) => <span key={item}>{item}</span>)}</div></div>
        </div>
      </section>

      <section className="stay-note section-wrap">
        <div className="stay-number">38</div>
        <div><div className="section-kicker">ROOM TO FEEL AT EASE</div><h2>Made for the moments<br /><em>between destinations.</em></h2><p>With 38 rooms across five floors, Imperia offers a welcoming base for your time in Navi Mumbai.</p></div>
      </section>

      <section className="contact-section" id="location">
        <div className="contact-inner section-wrap" id="contact">
          <div><div className="section-kicker">YOUR STAY STARTS HERE</div><h2>We would love<br />to welcome you.</h2><p>Find us on Thane–Belapur Road, Rabale, Navi Mumbai.</p></div>
          <div className="contact-action"><a className="button button-light" href={bookingLink}>Make an enquiry <span>↗</span></a><span className="contact-note">For reservations and room enquiries</span></div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">I</span><span className="brand-name">IMPERIA <small>BOUTIQUE HOTEL</small></span></a>
        <span>RABALE · NAVI MUMBAI</span>
        <span>© {new Date().getFullYear()} IMPERIA BOUTIQUE HOTEL</span>
      </footer>
    </main>
  );
}
