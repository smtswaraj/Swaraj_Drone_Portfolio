import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { pricing, profile } from "../data/portfolio";

const groups = ["All", "Reels & Shoots", "Property", "Events"];

export default function PricingSection() {
  const [activeGroup, setActiveGroup] = useState("All");
  const visibleItems = activeGroup === "All"
    ? pricing
    : pricing.filter(item => item.group === activeGroup);

  const getBookHref = item => {
    const msg = encodeURIComponent(`Hi ${profile.name}, I'm interested in "${item.service}" (${item.price}).`);
    if (profile.whatsapp) return `${profile.whatsapp}?text=${msg}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(item.service)}&body=${msg}`;
  };

  return (
    <section className="pricing-section section-pad" id="pricing">
      <SectionHeading
        eyebrow="04 / RATES & PACKAGES"
        title={<>TRANSPARENT<br/><span className="muted-title">PRICING.</span></>}
        note="Suggested rates for aerial shoots and cinematic edits. Final quotes adjust based on location, flight time and deliverables."
      />

      <div className="pricing-toolbar" role="tablist" aria-label="Filter services by category">
        {groups.map(group => (
          <button
            key={group}
            type="button"
            role="tab"
            aria-selected={activeGroup === group}
            className={activeGroup === group ? "pricing-tab active" : "pricing-tab"}
            onClick={() => setActiveGroup(group)}
          >
            {group}
          </button>
        ))}
      </div>

      <div className="pricing-list">
        {visibleItems.map(item => (
          <article key={item.number} className={item.popular ? "pricing-row featured" : "pricing-row"}>
            <div className="pricing-index">
              <span>{item.number}</span>
            </div>

            <div className="pricing-info">
              <div className="pricing-badges">
                <span className="pricing-tag">{item.tag}</span>
                {item.popular && <span className="pricing-popular"><Sparkles size={11}/> MOST BOOKED</span>}
              </div>
              <h3>{item.service}</h3>
              <p>{item.detail}</p>
            </div>

            <div className="pricing-cost">
              <span>SUGGESTED PRICE</span>
              <strong>{item.price}</strong>
            </div>

            <div className="pricing-action">
              <a
                className="pricing-book"
                href={getBookHref(item)}
                target={profile.whatsapp ? "_blank" : undefined}
                rel={profile.whatsapp ? "noreferrer" : undefined}
              >
                Book now <ArrowUpRight size={15}/>
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="pricing-footer">
        <p>Need a custom multi-day shoot or raw 5.4K footage only? Let’s tailor a package for your project.</p>
        <a className="button button-light" href="#contact">Request custom quote <ArrowUpRight size={16}/></a>
      </div>
    </section>
  );
}
