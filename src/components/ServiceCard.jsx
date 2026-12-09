import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <div className="service-top"><span>{service.number}</span><ArrowUpRight size={19}/></div>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
    </article>
  );
}