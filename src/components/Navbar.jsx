import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const links = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["Pricing", "#pricing"],
  ["About", "#about"],
  ["Contact", "#contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={scrolled || open ? "navbar scrolled" : "navbar"}>
      <a className="brand" href="#home" aria-label="Swaraj Nayak home">
        <BrandLogo size={42} />
        <span>SWARAJ NAYAKK<small>AERIAL VISUALS</small></span>
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X size={21}/> : <Menu size={21}/>}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#pricing" onClick={() => setOpen(false)}>Book Now <span>↗</span></a>
      </nav>
    </header>
  );
}