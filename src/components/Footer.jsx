import { Instagram, Youtube, ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="footer">
      <div><a className="footer-brand" href="#home"><BrandLogo size={34} /><span>SWARAJ NAYAK</span></a><p>Made to be seen from a different perspective.</p></div>
      <div className="footer-right">
        {profile.instagram && <a href={profile.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={17}/> Instagram <ArrowUpRight size={14}/></a>}
        <a href={profile.youtube} target="_blank" rel="noopener noreferrer"><Youtube size={17}/> YouTube <ArrowUpRight size={14}/></a>
        <a href="#contact">Start a project <ArrowUpRight size={14}/></a>
        <small>© {new Date().getFullYear()} Swaraj Nayak</small>
      </div>
    </footer>
  );
}