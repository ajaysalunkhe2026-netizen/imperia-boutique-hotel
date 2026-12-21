const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
const bookingLink = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello, I would like to enquire about a stay at Imperia Boutique Hotel.")}`
  : "#contact";

const roomFacts = [
  { no: "01", name: "The Deluxe", size: "220", detail: "sq ft", note: "A considered retreat, with a king bed, city views and the comforts that make it easy to settle in.", className: "deluxe-room" },
  { no: "02", name: "The Suite", size: "350", detail: "sq ft", note: "A little more room to make your own, with a separate living area and a king-size bed.", className: "suite-room" },
];

const comforts = ["King-size bed", "Air conditioning", "Complimentary Wi-Fi", "In-room dining", "Tea & coffee kettle", "Work desk", "Hot water", "City views"];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Imperia Boutique Hotel home">
          <span className="monogram">I<span>.</span></span>
          <span className="wordmark-copy">IMPERIA<small>BOUTIQUE HOTEL</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#story">The feeling</a><a href="#rooms">Stay</a><a href="#details">Details</a>
        </nav>
        <a className="topbar-link" href={bookingLink}>RESERVE / ENQUIRE <span>↗</span></a>
      </header>

      <section className="opening">
        <div className="opening-backdrop"><div className="opening-orb" /><div className="opening-window"><i /><b /><em /></div></div>
        <div className="opening-meta"><span>RABALE · NAVI MUMBAI</span><span>AN ADDRESS TO ARRIVE AT</span></div>
        <div className="opening-content">
          <p className="micro-label"><span /> A MORE PERSONAL KIND OF HOSPITALITY</p>
          <h1>Find your<br /><em>own pace.</em></h1>
          <div className="opening-bottom">
            <p>Somewhere between the energy of the city and the quiet of your own space, there is a stay that feels just right.</p>
            <a className="round-link" href="#story" aria-label="Discover Imperia">↓</a>
          </div>
        </div>
        <div className="opening-side">THE IMPERIA EXPERIENCE — EST. FOR YOUR COMFORT</div>
        <div className="opening-foot"><span>01 — 04</span><span>SCROLL TO DISCOVER</span></div>
      </section>

      <section className="manifesto" id="story">
        <div className="manifesto-label"><span>01</span><span>THE FEELING</span></div>
        <div className="manifesto-main">
          <p className="eyebrow">A STAY, THOUGHT THROUGH</p>
          <h2>Luxury isn't louder.<br /><em>It's more considered.</em></h2>
          <div className="manifesto-copy"><span className="fine-rule" /><p>At Imperia, the little things make the difference. A room that welcomes you in. Space to pause. The everyday essentials, thoughtfully brought together.</p></div>
        </div>
        <div className="manifesto-stamp">I<span>✳</span></div>
      </section>

      <section className="rooms" id="rooms">
        <div className="rooms-top">
          <div><p className="eyebrow">02 / YOUR SPACE</p><h2>Choose the<br /><em>way you stay.</em></h2></div>
          <p className="rooms-intro">Two room experiences. One simple promise: room to feel at ease.</p>
        </div>
        <div className="room-list">
          {roomFacts.map((room) => (
            <article className={`room-entry ${room.className}`} key={room.no}>
              <div className="room-art" aria-hidden="true">
                <div className="room-glow" /><div className="room-wall" /><div className="room-window"><span /><span /><span /></div>
                <div className="room-bed"><i /><b /><em /></div><div className="room-lamp" />
                <span className="art-index">{room.no} / IMPERIA</span>
              </div>
              <div className="room-description">
                <div className="room-heading"><span className="eyebrow">{room.no} — ROOM COLLECTION</span><span className="room-measure">{room.size} <small>{room.detail}</small></span></div>
                <h3>{room.name}</h3><p>{room.note}</p>
                <a href={bookingLink}>ENQUIRE ABOUT THIS ROOM <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="comfort" id="details">
        <div className="comfort-heading"><p className="eyebrow">03 / THE DETAILS</p><h2>Everything you need.<br /><em>Nothing you don't.</em></h2></div>
        <div className="comfort-grid">
          {comforts.map((item, index) => <div className="comfort-item" key={item}><span>0{index + 1}</span><p>{item}</p><b>↗</b></div>)}
        </div>
      </section>

      <section className="signature">
        <div className="signature-number">38</div>
        <div className="signature-copy"><p className="eyebrow">04 / ROOM TO UNWIND</p><h2>Make space<br />for <em>yourself.</em></h2><p>38 rooms across five floors, with Deluxe and Suite options for the stay that suits you.</p><a className="signature-cta" href={bookingLink}>LET'S PLAN YOUR STAY <span>↗</span></a></div>
        <div className="signature-vertical">IMPERIA BOUTIQUE HOTEL · NAVI MUMBAI</div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-main"><p className="eyebrow">WHEN YOU'RE READY</p><h2>We'll leave<br /><em>the light on.</em></h2><a href={bookingLink} className="footer-button">MAKE AN ENQUIRY <span>↗</span></a></div>
        <div className="footer-bottom"><a className="wordmark footer-mark" href="#"><span className="monogram">I<span>.</span></span><span className="wordmark-copy">IMPERIA<small>BOUTIQUE HOTEL</small></span></a><span>RABALE · NAVI MUMBAI</span><span>© {new Date().getFullYear()} IMPERIA</span></div>
      </footer>
    </main>
  );
}
