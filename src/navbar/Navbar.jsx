import { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Rooms", "Dining", "Experiences", "Gallery", "About"];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-500
          ${scrolled
            ? "px-12 py-3.5 bg-sea-900/92 backdrop-blur-md border-b border-gold-400/20"
            : "px-12 py-7 bg-transparent"
          }`}
      >
        <a href="#" className="flex flex-col leading-none no-underline">
          <span className="font-display font-light text-2xl tracking-widest text-sand-100">
            Seawave Mirissa
          </span>
          <span className="font-body font-normal text-[0.6rem] tracking-widest uppercase text-gold-400 mt-0.5">
            Boutique Hotel & Spa
          </span>
        </a>

        <ul className="hidden md:flex gap-9 list-none m-0 p-0">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="relative font-body font-light text-[0.78rem] tracking-widest uppercase
                           text-sand-100/80 no-underline transition-colors duration-300
                           hover:text-sand-100
                           after:content-[''] after:absolute after:bottom-[-4px] after:left-0
                           after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300
                           hover:after:w-full"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#book"
          className="hidden md:inline-block font-body font-medium text-[0.72rem] tracking-widest uppercase
                     text-sea-900 bg-gold-400 border border-gold-400 px-6 py-2.5 no-underline
                     transition-all duration-300 hover:bg-transparent hover:text-gold-400"
        >
          Book Now
        </a>

        <button
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span
            className="block w-6 h-px bg-sand-100 transition-all duration-300"
            style={{ transform: menuOpen ? "rotate(45deg) translate(4px,4px)" : "none" }}
          />
          <span
            className="block w-6 h-px bg-sand-100 transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 h-px bg-sand-100 transition-all duration-300"
            style={{ transform: menuOpen ? "rotate(-45deg) translate(4px,-4px)" : "none" }}
          />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-10
                    bg-sea-900/97 transition-all duration-400
                    ${menuOpen ? "flex" : "hidden"}`}
      >
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            className="font-display font-light text-[2.2rem] tracking-wide text-sand-100 no-underline
                       transition-colors duration-300 hover:text-gold-400"
          >
            {l}
          </a>
        ))}
        <a
          href="#book"
          onClick={() => setMenuOpen(false)}
          className="font-body font-medium text-[0.8rem] tracking-widest uppercase text-gold-400 no-underline"
        >
          Book Now
        </a>
      </div>
    </>
  );
};

export default Navbar;