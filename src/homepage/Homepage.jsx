import { useState, useEffect, useRef } from "react";
import Navbar from "../navbar/Navbar";

const rooms = [
  {
    name: "Ocean Horizon Suite",
    view: "Unobstructed sea view",
    size: "68 m²",
    price: "USD 280",
    tag: "Most Popular",
    img: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376205/sri-lanka-thebeachhousemirissa-53_yqjp7y.jpg",
  },
  {
    name: "Garden Plunge Villa",
    view: "Private tropical garden",
    size: "95 m²",
    price: "USD 390",
    tag: "Private Pool",
    img: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376205/penthouse-suite-ameni-list-2_sla2jo.jpg",
  },
  {
    name: "Clifftop Retreat",
    view: "Panoramic coastline",
    size: "52 m²",
    price: "USD 195",
    tag: "Sea Breeze",
    img: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376205/sri-lanka-thebeachhousemirissa-52_v9gwda.jpg",
  },
];

const experiences = [
  { icon: "🐋", title: "Whale Watching",  desc: "Blue whales & dolphins in the Indian Ocean. Nov–Apr peak season with expert guides." },
  { icon: "🏄", title: "Surf Lessons",    desc: "Gentle breaks perfect for beginners, private coaching available at dawn and dusk." },
  { icon: "🌿", title: "Ayurveda Spa",    desc: "Traditional Sri Lankan treatments with locally-sourced herbs and ocean-inspired rituals." },
  { icon: "🍛", title: "Cooking Classes", desc: "Authentic rice & curry, coconut roti, fresh seafood — taught by local village chefs." },
];

const galleryImgs = [
  { src: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376205/expedia_group-4565156-514eb1-971095_nkobps.jpg", tall: true,  alt: "Hotel exterior" },
  { src: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376203/753451423_mxqjt1.jpg",                           tall: false, alt: "Beach view" },
  { src: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376203/400363898_kuygky.jpg",                           tall: false, alt: "Pool area" },
  { src: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376203/234139560_qmgnuw.jpg",                           tall: false, alt: "Sunset view" },
  { src: "https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376214/8268513-sri-lanka-4580983_zyfnhi.jpg",           tall: false, alt: "Sri Lanka landscape" },
];

/* ── Scroll-reveal hook (kept from original but can be enhanced with Tailwind) ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Homepage() {
  const [scrolled,  setScrolled]  = useState(false);
  const [checkIn,   setCheckIn]   = useState("");
  const [checkOut,  setCheckOut]  = useState("");
  const [guests,    setGuests]    = useState("2 Guests");
  const parallaxRef = useRef(null);

  useReveal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      if (parallaxRef.current)
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-sea-900 text-sand-100 font-body overflow-x-hidden">
      
      {/* Navbar Component - fully responsive */}
     <Navbar/>

      {/* ── HERO ── */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden" id="hero">
        <div className="absolute inset-0 overflow-hidden" ref={parallaxRef}>
          <img
            src="https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376214/8268513-sri-lanka-4580983_zyfnhi.jpg"
            alt="Mirissa coastline"
            className="w-full h-full object-cover scale-105 animate-heroZoom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sea-900/85 via-sea-900/30 to-transparent bg-gradient-to-t from-sea-900/60 via-transparent" />
        </div>
        <div className="relative z-10 px-6 md:px-16 max-w-[750px]">
          <p className="font-body text-[0.68rem] tracking-[0.3em] uppercase text-gold-400 mb-6 animate-fadeUp">
            Mirissa · Southern Sri Lanka
          </p>
          <h className="font-display font-light text-[clamp(3rem,7vw,5.5rem)] leading-[1.05] text-sand-100 mb-6 animate-fadeUp animation-delay-200">
            Where the<br />
            <em className="text-gold-400 not-italic">Indian Ocean</em><br />
            Whispers
          </h>
          <p className="font-light text-base leading-relaxed text-sand-100/60 max-w-md mb-10 animate-fadeUp animation-delay-400">
            A sanctuary perched above Mirissa's golden shores — where lush palms meet
            turquoise waters and every sunset belongs to you.
          </p>
          <div className="flex flex-wrap gap-6 items-center animate-fadeUp animation-delay-600">
            <a href="#book" className="btn-primary">Reserve Your Stay</a>
            <a href="#rooms" className="btn-ghost group">
              Explore Rooms <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fadeIn animation-delay-1000">
          <div className="w-px h-12 bg-gradient-to-b from-gold-400 to-transparent animate-scrollPulse" />
          <span className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-dim">Scroll</span>
        </div>
      </section>

      {/* ── BOOKING BAR (fully responsive) ── */}
      <div className="bg-sea-900/97 border-y border-gold-400/15" id="book">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row">
          {[
            { label:"Check In",  el:<input type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)} className="booking-input" /> },
            { label:"Check Out", el:<input type="date" value={checkOut} onChange={e=>setCheckOut(e.target.value)} className="booking-input" /> },
            { label:"Guests",    el:(
              <select value={guests} onChange={e=>setGuests(e.target.value)} className="booking-input bg-transparent">
                {["1 Guest","2 Guests","3 Guests","4 Guests","5+ Guests"].map(g=>(
                  <option key={g}>{g}</option>
                ))}
              </select>
            )},
          ].map(({ label, el }) => (
            <div key={label} className="flex-1 p-4 md:p-5 border-b md:border-b-0 md:border-r border-gold-400/12">
              <label className="block text-[0.6rem] tracking-[0.2em] uppercase text-gold-400 mb-1">{label}</label>
              {el}
            </div>
          ))}
          <button className="bg-gold-400 hover:bg-gold-300 text-sea-900 font-body font-medium text-[0.68rem] tracking-[0.15em] uppercase px-8 py-5 transition-colors">
            Check Availability
          </button>
        </div>
      </div>

      {/* ── ROOMS (responsive grid) ── */}
      <section id="rooms" className="max-w-7xl mx-auto px-6 md:px-16 py-20 md:py-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-14 reveal">
          <div>
            <p className="section-eyebrow">Accommodations</p>
            <h2 className="section-title">Rooms &amp; <em className="text-gold-400 not-italic">Villas</em></h2>
          </div>
          <p className="text-sand-100/50 text-sm leading-relaxed max-w-md">
            Each space dissolves the boundary between inside and the ocean beyond —
            crafted for those who seek stillness.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[3px]">
          {rooms.map((room, i) => (
            <div key={room.name} className={`group relative overflow-hidden cursor-pointer reveal reveal-delay-${i+1}`}>
              <div className="h-[450px] overflow-hidden relative">
                <img src={room.img} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-sea-900/95 via-sea-900/20 to-transparent" />
                <span className="absolute top-5 left-5 text-[0.58rem] tracking-[0.15em] uppercase text-sea-900 bg-gold-400 px-2 py-1">
                  {room.tag}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
                  <h3 className="font-display text-2xl text-sand-100 mb-1">{room.name}</h3>
                  <div className="flex gap-2 text-xs text-sand-100/45 mb-2">
                    <span>{room.view}</span><span>·</span><span>{room.size}</span>
                  </div>
                  <div className="font-display text-lg text-gold-400">
                    {room.price} <span className="font-body text-[0.62rem] text-sand-100/35">/ night</span>
                  </div>
                  <a href="#book" className="inline-block mt-3 text-[0.62rem] tracking-[0.15em] uppercase text-gold-400 border-b border-gold-400/30 pb-0.5 opacity-0 translate-y-2 transition-all group-hover:opacity-100 group-hover:translate-y-0">
                    Reserve →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT (responsive two columns) ── */}
      <div id="about" className="border-y border-gold-400/10 bg-sea-800/5">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-20 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative reveal">
            <img
              src="https://res.cloudinary.com/dzbpb4eis/image/upload/v1780376205/10_cwi5vm.jpg"
              alt="Seawave hotel"
              className="w-full h-[420px] md:h-[520px] object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-5 -right-5 w-2/3 h-2/3 border border-gold-400/35 pointer-events-none hidden md:block" />
            <div className="absolute bottom-8 left-[-1rem] md:left-[-2rem] bg-gold-400 text-sea-900 p-5 md:p-6">
              <span className="font-display font-semibold text-4xl block">24</span>
              <span className="text-[0.6rem] tracking-[0.18em] uppercase font-medium">Luxury Suites</span>
            </div>
          </div>
          <div className="reveal reveal-delay-2">
            <p className="section-eyebrow">Our Story</p>
            <h2 className="section-title mb-6">Born from the <em className="text-gold-400 not-italic">Sea</em></h2>
            <p className="text-sand-100/60 text-sm leading-relaxed mb-4">
              Seawave was conceived by a local family who grew up watching the fishermen's
              boats return at dawn, the waters glowing gold. We built this retreat to share
              the soul of Mirissa — its unhurried rhythms, its astonishing marine life, and
              the warmth that lives in every cup of Ceylon tea.
            </p>
            <p className="text-sand-100/60 text-sm leading-relaxed mb-8">
              From our clifftop perch you'll watch blue whales breach in the distance, taste
              cooking that has never left this village, and sleep to the sound of waves below.
            </p>
            <a href="#experiences" className="btn-primary">Discover Experiences</a>
          </div>
        </div>
      </div>

      {/* ── GALLERY (responsive grid with tall variant) ── */}
      <section id="gallery" className="max-w-7xl mx-auto px-6 md:px-16 py-20 md:py-24">
        <div className="mb-12 reveal">
          <p className="section-eyebrow">Visual Journey</p>
          <h2 className="section-title">The <em className="text-gold-400 not-italic">Gallery</em></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[280px] gap-[3px]">
          {galleryImgs.map((img, i) => (
            <div 
              key={i} 
              className={`overflow-hidden cursor-pointer reveal reveal-delay-${i % 4} ${img.tall ? 'lg:row-span-2' : ''}`}
              style={img.tall ? { gridRow: 'span 2' } : {}}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105 hover:brightness-110" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ── EXPERIENCES (responsive 1→2→4 cols) ── */}
      <section id="experiences" className="max-w-7xl mx-auto px-6 md:px-16 pb-20 md:pb-24">
        <div className="reveal">
          <p className="section-eyebrow">Curated for You</p>
          <h2 className="section-title">Island <em className="text-gold-400 not-italic">Experiences</em></h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-gold-400/10 mt-12">
          {experiences.map((e, i) => (
            <div key={e.title} className={`bg-sea-900 p-8 md:p-10 transition-colors hover:bg-sea-800/30 reveal reveal-delay-${i+1}`}>
              <span className="text-3xl mb-4 block">{e.icon}</span>
              <h3 className="font-display text-xl text-sand-100 mb-2">{e.title}</h3>
              <p className="text-sand-100/45 text-sm leading-relaxed">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── QUOTE ── */}
      <div className="text-center py-20 md:py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-radial-gradient from-sea-600/10 to-transparent" />
        <div className="font-display text-[8rem] md:text-[10rem] leading-none text-gold-400/10 relative z-10 reveal">&ldquo;</div>
        <p className="font-display font-light italic text-sand-100 text-xl md:text-3xl max-w-3xl mx-auto relative z-10 leading-relaxed reveal reveal-delay-1">
          The sea, once it casts its spell, holds one in its net of wonder forever.
        </p>
        <p className="text-[0.68rem] tracking-[0.2em] uppercase text-gold-400 mt-5 relative z-10 reveal reveal-delay-2">
          — Jacques Cousteau
        </p>
      </div>

      {/* ── FOOTER (responsive) ── */}
      <footer className="border-t border-gold-400/12 max-w-7xl mx-auto px-6 md:px-16 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-display text-center md:text-left">
          Seawave Mirissa
          <span className="block font-body text-[0.58rem] tracking-[0.2em] uppercase text-gold-400 mt-1">Boutique Hotel &amp; Spa · Est. 2018</span>
        </div>
        <ul className="flex flex-wrap justify-center gap-6 list-none">
          {["Instagram","Rooms","Dining","Contact"].map(l => (
            <li key={l}><a href="#" className="text-sand-100/35 text-[0.68rem] tracking-[0.12em] uppercase hover:text-gold-400 transition-colors">{l}</a></li>
          ))}
        </ul>
        <p className="text-sand-100/20 text-[0.68rem]">© 2025 Seawave Mirissa. All rights reserved.</p>
      </footer>

      {/* Tailwind custom utilities + keyframes (must be in global CSS, but included here via style tag) */}
      <style jsx>{`
        @keyframes heroZoom {
          to { transform: scale(1); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scrollPulse {
          0% { opacity: 0.3; transform: scaleY(0); transform-origin: top; }
          50% { opacity: 1; }
          100% { opacity: 0.3; transform: scaleY(1); transform-origin: top; }
        }
        .animate-heroZoom { animation: heroZoom 12s ease-out forwards; }
        .animate-fadeUp { animation: fadeUp 0.8s forwards; opacity: 0; }
        .animate-fadeIn { animation: fadeIn 1s forwards; opacity: 0; }
        .animate-scrollPulse { animation: scrollPulse 2s infinite; }
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-600 { animation-delay: 0.6s; }
        .animation-delay-1000 { animation-delay: 1s; }
        
        .reveal { opacity: 0; transform: translateY(32px); transition: opacity 0.8s ease, transform 0.8s ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }
        
        .btn-primary {
          font-family: 'Jost', sans-serif;
          font-weight: 500;
          font-size: 0.68rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #0a1f16;
          background: #c9a96e;
          border: 1px solid #c9a96e;
          padding: 0.8rem 2rem;
          text-decoration: none;
          transition: all 0.3s;
          display: inline-block;
        }
        .btn-primary:hover {
          background: transparent;
          color: #c9a96e;
        }
        .btn-ghost {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.68rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(240, 234, 216, 0.6);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          transition: all 0.3s;
        }
        .btn-ghost:hover {
          color: #f0ead8;
        }
        .section-eyebrow {
          font-family: 'Jost', sans-serif;
          font-size: 0.62rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #c9a96e;
          margin-bottom: 0.75rem;
        }
        .section-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 300;
          font-size: clamp(2rem, 4vw, 3.2rem);
          color: #f0ead8;
          line-height: 1.1;
        }
        .booking-input {
          background: transparent;
          border: none;
          outline: none;
          color: #f0ead8;
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.9rem;
          width: 100%;
          color-scheme: dark;
        }
        .booking-input option {
          background: #071a12;
        }
        .bg-radial-gradient {
          background: radial-gradient(ellipse 70% 50% at 50% 50%, rgba(26, 122, 94, 0.1) 0%, transparent 70%);
        }
        /* Mobile adjustments */
        @media (max-width: 768px) {
          .btn-primary, .btn-ghost {
            padding: 0.7rem 1.5rem;
            font-size: 0.6rem;
          }
          .section-title {
            font-size: clamp(1.8rem, 5vw, 2.5rem);
          }
        }
      `}</style>
    </div>
  );
}