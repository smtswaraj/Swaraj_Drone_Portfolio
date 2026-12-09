import { ArrowDown, ArrowUpRight, CalendarCheck, MapPin, MessageCircle, MoveUpRight, Phone } from "lucide-react";
import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import ProjectCard from "./components/ProjectCard";
import ServiceCard from "./components/ServiceCard";
import PricingSection from "./components/PricingSection";
import Footer from "./components/Footer";
import { profile, projects, services, capabilities } from "./data/portfolio";

export default function App() {
  const emailReady = profile.email && !profile.email.startsWith("YOUR_");
  const phoneReady = profile.phone && !profile.phone.startsWith("YOUR_");
  const telHref = phoneReady ? `tel:+91${profile.phone.replace(/\D/g, "").slice(-10)}` : "#contact";
  const bookWhatsappHref = profile.whatsapp
    ? `${profile.whatsapp}?text=${encodeURIComponent(`Hi ${profile.name}, I would like to book a drone shoot.`)}`
    : "#contact";
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-layout">
            <div className="hero-content">
              <p className="hero-kicker"><span className="live-dot"/> AVAILABLE FOR BOOKINGS · 5.4K AERIAL CINEMA</p>
              <h1>THE WORLD,<br/><em>FROM ABOVE.</em></h1>
              <p className="hero-intro">{profile.intro}</p>
              <div className="hero-actions">
                <a
                  className="button button-book"
                  href={bookWhatsappHref}
                  target={profile.whatsapp ? "_blank" : undefined}
                  rel={profile.whatsapp ? "noreferrer" : undefined}
                >
                  <MessageCircle size={17}/> Book Now <ArrowUpRight size={17}/>
                </a>
                <a className="button button-glass" href="#pricing">View Pricing</a>
                <a className="text-link" href="#work">Explore work <span>↗</span></a>
              </div>
            </div>

            <aside className="hero-booking-card" aria-label="Quick booking">
              <div className="hero-card-top">
                <span className="hero-card-badge"><span className="live-dot"/> INSTANT BOOKING</span>
                <span className="hero-card-rate">From ₹1,500</span>
              </div>
              <h2>Book your aerial shoot.</h2>
              <p className="hero-card-copy">Reels, real estate, architecture, weddings &amp; events captured in cinema-grade 5.4K.</p>
              <div className="hero-card-meta">
                <div><span>DRONE</span><strong>{profile.drone}</strong></div>
                <div><span>DIRECT LINE</span><strong>{phoneReady ? profile.phone : profile.location}</strong></div>
              </div>
              <div className="hero-card-actions">
                <a
                  className="button button-book hero-card-cta"
                  href={bookWhatsappHref}
                  target={profile.whatsapp ? "_blank" : undefined}
                  rel={profile.whatsapp ? "noreferrer" : undefined}
                >
                  <CalendarCheck size={16}/> Book Now on WhatsApp <ArrowUpRight size={16}/>
                </a>
                <div className="hero-card-subactions">
                  {phoneReady && <a href={telHref}><Phone size={13}/> Call {profile.phone}</a>}
                  <a href="#pricing">All 7 packages ↗</a>
                </div>
              </div>
            </aside>
          </div>
          <div className="hero-bottom">
            <span><MapPin size={14}/> {profile.location}</span>
            <span>DJI AIR 2S · 5.4K ULTRA-HD FILMMAKING</span>
            <a href="#work">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
          </div>
          <div className="hero-side-label">A DIFFERENT POINT OF VIEW — EST. 2026</div>
        </section>

        <section className="intro-strip" id="about">
          <p className="eyebrow">01 / THE PILOT</p>
          <div className="intro-copy">
            <h2>Not just a view.<br/><span>A point of view.</span></h2>
            <div><p>{profile.about}</p><a className="inline-link" href={profile.youtube} target="_blank" rel="noreferrer">Explore my YouTube channel <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="intro-stats">
            <div><strong>5.4K</strong><span>ULTRA-HD CAPTURE</span></div>
            <div><strong>01</strong><span>DJI AIR 2S</span></div>
            <div><strong>∞</strong><span>WAYS TO SEE IT</span></div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <SectionHeading eyebrow="02 / SELECTED WORK" title={<>AERIAL STORIES<span className="accent-dot">.</span></>} note="A selection of my aerial filming and cinematic video work. Select a project to watch the video on YouTube."/>
          <div className="project-grid">
            {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index}/>)}
          </div>
          <div className="center-link"><a className="button button-outline" href={profile.youtube} target="_blank" rel="noreferrer">See all videos on YouTube <ArrowUpRight size={17}/></a></div>
        </section>

        <section className="services-section section-pad" id="services">
          <SectionHeading eyebrow="03 / WHAT I DO" title={<>BUILT FOR THE<br/><span className="muted-title">BIG PICTURE.</span></>} note="Aerial visuals that help a place, property or story make a stronger first impression."/>
          <div className="services-grid">{services.map(service => <ServiceCard key={service.number} service={service}/>)}</div>
          <div className="capabilities"><span>CAPABILITIES</span>{capabilities.map(item => <b key={item}>{item}</b>)}</div>
        </section>

        <PricingSection />

        <section className="quote-section">
          <div className="quote-bg"/>
          <p className="eyebrow">THE RIGHT ANGLE CHANGES EVERYTHING</p>
          <h2>SEE MORE.<br/><em>FEEL MORE.</em></h2>
          <p>Let’s create something worth looking up for.</p>
          <a className="button button-light" href="#contact">Let’s create together <MoveUpRight size={17}/></a>
        </section>

        <section className="contact-section section-pad" id="contact">
          <SectionHeading eyebrow="05 / GET IN TOUCH" title={<>HAVE A PROJECT<br/>IN MIND<span className="accent-dot">?</span></>} note="Tell me what you want to capture. I’d be happy to discuss your next aerial video project."/>
          <div className="contact-bottom">
            <div><span className="contact-label">AVAILABLE FOR SELECT PROJECTS</span><a className="big-email" href={emailReady ? `mailto:${profile.email}` : `mailto:?subject=Drone%20videography%20enquiry`}>LET’S TALK <ArrowUpRight size={28}/></a><p className="contact-hint">{emailReady ? <a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}</a> : "Add your email in src/data/portfolio.js"}</p></div>
            <div className="contact-details">
              <p><span>BASED IN</span>{profile.location}</p>
              <p><span>DRONE</span>{profile.drone}</p>
              {phoneReady && (
                <>
                  <p><span>PHONE</span><a className="contact-link" href={`tel:+91${profile.phone.replace(/\D/g, "").slice(-10)}`}>{profile.phone}</a></p>
                  {profile.whatsapp && <p><span>WHATSAPP</span><a className="contact-link" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">{profile.phone} <ArrowUpRight size={14}/></a></p>}
                </>
              )}
              {profile.instagram && (
                <p><span>INSTAGRAM</span><a className="contact-link" href={profile.instagram} target="_blank" rel="noopener noreferrer">@{profile.instagramHandle} <ArrowUpRight size={14}/></a></p>
              )}
              <p><span>YOUTUBE</span><a className="contact-link" href={profile.youtube} target="_blank" rel="noopener noreferrer">YouTube channel <ArrowUpRight size={14}/></a></p>
            </div>
          </div>
        </section>
      </main>
      <Footer/>
    </>
  );
}