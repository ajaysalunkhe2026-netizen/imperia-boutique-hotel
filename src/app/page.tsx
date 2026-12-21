"use client";
import { trackWhatsAppBookingClick } from "@/lib/analytics";
import { getWhatsAppBookingUrl } from "@/lib/whatsapp";

const images = {
  hero: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=90",
  deluxe: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85",
  suite: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
  lobby: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
  detail: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85"
};
function BookingLink({ children, location = "website" }: { children: React.ReactNode; location?: string }) {
  const href = getWhatsAppBookingUrl("Hello, I would like to enquire about a stay at Imperia Boutique Hotel.");
  return <a className="button button-dark" href={href || "#contact"} target={href ? "_blank" : undefined} rel={href ? "noreferrer" : undefined} onClick={() => trackWhatsAppBookingClick(location)}>{children}<span>↗</span></a>;
}
const deluxe = ["220 sq. ft. / 20 sq. m.", "King-size bed", "City view", "In-room dining", "Wi-Fi", "Work desk"];
const suite = ["350 sq. ft. / 33 sq. m.", "King-size bed", "Separate living area", "Bathtub & jacuzzi", "Mini refrigerator", "Dining space"];
export default function HomePage() {
 return <main>
  <header className="site-header">
   <a className="wordmark" href="#home"><span className="wordmark-mark">I</span><span><strong>IMPERIA</strong><small>BOUTIQUE HOTEL</small></span></a>
   <nav className="desktop-nav"><a href="#stay">The stay</a><a href="#experience">Experience</a><a href="#gallery">Gallery</a><a href="#contact">Contact</a></nav>
   <BookingLink location="header">Enquire now</BookingLink>
  </header>
  <section className="hero" id="home" style={{backgroundImage:"linear-gradient(90deg,rgba(15,18,16,.72),rgba(15,18,16,.35) 48%,rgba(15,18,16,.08)),url("+images.hero+")"}}>
   <div className="hero-content"><p className="eyebrow eyebrow-light">A QUIETER KIND OF LUXURY · THOUGHTFUL STAYS</p><h1>Stay a little<br/><em>closer to</em> extraordinary.</h1><p className="hero-copy">An intimate city retreat shaped around considered comfort, warm hospitality and the little details that make a stay memorable.</p><div className="hero-actions"><BookingLink location="hero">Discover your stay</BookingLink><a className="text-link text-link-light" href="#stay">Explore the hotel ↓</a></div></div>
   <div className="hero-foot"><span>IMPERIA BOUTIQUE HOTEL</span><span>COMFORT, WITH CHARACTER</span><span>01 — 05 FLOORS</span></div>
  </section>
  <section className="intro section-wrap" id="experience"><div className="intro-label"><span className="gold-line"/> THE IMPERIA FEELING</div><div className="intro-main"><h2>Made for the moments<br/>that <em>stay with you.</em></h2><div className="intro-text"><p>Some places simply make it easier to slow down. At Imperia, welcoming spaces, considered amenities and attentive service come together to make every visit feel effortless.</p><a className="text-link" href="#gallery">A glimpse inside ↗</a></div></div><div className="stat-strip"><div><strong>38</strong><span>Thoughtfully appointed rooms</span></div><div><strong>05</strong><span>Floors of comfort</span></div><div><strong>02</strong><span>Distinct room experiences</span></div><div className="stat-note">A personal welcome.<br/>A place to feel at ease.</div></div></section>
  <section className="rooms-section" id="stay"><div className="section-wrap"><div className="section-heading"><div><p className="eyebrow">ROOMS & SUITES</p><h2>Your space to<br/><em>unwind.</em></h2></div><p>Choose the room that feels right. Each space brings together restful comfort and the essentials of a seamless stay.</p></div>
   <article className="room-card"><div className="room-image"><img src={images.deluxe} alt="Warm, refined deluxe hotel bedroom"/><span className="image-index">01 / DELUXE</span></div><div className="room-info"><p className="eyebrow">THE EVERYDAY ESCAPE</p><h3>Deluxe <em>Room</em></h3><p className="room-desc">A calm, beautifully considered retreat with the comfort of a king-size bed and the city just beyond your window.</p><div className="room-specs"><span>220<small>SQ. FT.</small></span><span>01<small>KING BED</small></span><span>CITY<small>VIEW</small></span></div><ul className="feature-list">{deluxe.map(x=><li key={x}>{x}</li>)}</ul><BookingLink location="deluxe room">Enquire about this room</BookingLink></div></article>
   <article className="room-card room-card-reverse"><div className="room-image"><img src={images.suite} alt="Elegant hotel suite with a separate lounge area"/><span className="image-index">02 / SUITE</span></div><div className="room-info"><p className="eyebrow">ROOM TO LINGER</p><h3>The <em>Suite</em></h3><p className="room-desc">More room to settle in. A separate living area, generous details and thoughtful comforts make longer stays feel natural.</p><div className="room-specs"><span>350<small>SQ. FT.</small></span><span>01<small>KING BED</small></span><span>LOUNGE<small>AREA</small></span></div><ul className="feature-list">{suite.map(x=><li key={x}>{x}</li>)}</ul><BookingLink location="suite room">Enquire about the suite</BookingLink></div></article>
  </div></section>
  <section className="amenities section-wrap"><div className="amenity-photo"><img src={images.lobby} alt="Elegant hotel interior with warm natural materials"/><span>THE ART OF FEELING AT HOME</span></div><div className="amenity-content"><p className="eyebrow">THOUGHTFUL DETAILS</p><h2>Everything in<br/>its <em>right place.</em></h2><p className="amenity-lead">The comforts you need, with the care you notice.</p><div className="amenity-grid"><div><b>01</b><strong>Everyday ease</strong><span>Air conditioning, Wi-Fi, mineral water and in-room dining.</span></div><div><b>02</b><strong>Ready to refresh</strong><span>Hot water, toiletries and considered bathroom essentials.</span></div><div><b>03</b><strong>Space to focus</strong><span>Work desk, kettle and practical in-room comforts.</span></div><div><b>04</b><strong>Peace of mind</strong><span>Fire safety equipment, emergency exit maps and CCTV.</span></div></div></div></section>
  <section className="gallery-section" id="gallery"><div className="section-wrap"><div className="gallery-heading"><p className="eyebrow">A SENSE OF PLACE</p><h2>Details make<br/><em>the difference.</em></h2><p>A first look at the mood of your next stay.</p></div><div className="gallery-grid"><img src={images.detail} alt="Sophisticated interior design details"/><img src={images.suite} alt="Comfortable suite interior"/><img src={images.deluxe} alt="Deluxe guest room"/></div></div></section>
  <section className="closing-cta" id="contact"><p className="eyebrow eyebrow-light">YOUR STAY BEGINS HERE</p><h2>We look forward<br/>to welcoming <em>you.</em></h2><p>Tell us a little about your plans. Our team will help you with your stay.</p><BookingLink location="closing contact">Start a conversation</BookingLink><span className="cta-ornament">I</span></section>
  <footer className="site-footer"><a className="wordmark footer-wordmark" href="#home"><span className="wordmark-mark">I</span><span><strong>IMPERIA</strong><small>BOUTIQUE HOTEL</small></span></a><span>Thoughtful stays. Lasting impressions.</span><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Imperia Boutique Hotel</small></footer>
 </main>;
}