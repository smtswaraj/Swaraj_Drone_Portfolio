import { ArrowUpRight, Play } from "lucide-react";
import { profile } from "../data/portfolio";

const images = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"
];

export default function ProjectCard({ project, index }) {
  const href = project.videoId
    ? `https://www.youtube.com/watch?v=${project.videoId}`
    : `${profile.youtube}/search?query=${encodeURIComponent(project.search)}`;
  return (
    <a className={`project-card project-${index + 1}`} href={href} target="_blank" rel="noreferrer">
      <div className="project-image" style={{ backgroundImage: `url(${images[index % images.length]})` }}>
        <span className="project-number">0{index + 1}</span>
        <span className="play-icon"><Play size={17} fill="currentColor"/></span>
        <span className="image-hint">VIEW PROJECT <ArrowUpRight size={15}/></span>
      </div>
      <div className="project-meta">
        <div><p className="project-category">{project.category}</p><h3>{project.title}</h3></div>
        <ArrowUpRight className="project-arrow" size={21}/>
      </div>
      <p className="project-description">{project.description}</p>
    </a>
  );
}