import { Link } from "react-router-dom";
import ProjectPlaceholderIcon from "./icons/ProjectPlaceholderIcon";
import PrivateBadge from "./PrivateBadge";
import "./IncomingDrops.css";

interface Drop {
  id: number;
  title: string;
  metadata: string;
  description: string;
  href: string;
  external?: boolean;
  media?: string;
  type?: "image" | "video";
  fit?: "phone-stage" | "contain";
  visualLabel?: string;
  private?: boolean;
  mediaDark?: string;
}

const drops: Drop[] = [
  {
    id: 1,
    title: "Building an Agentic Design System for 8 Teams",
    metadata: "Design systems · AI",
    description:
      "Rebuilding a drifting design system so designers, engineers and AI agents all build on-brand UI from one source of truth.",
    href: "/projects/agentic-design-system",
    media: "/images/projects/publicis/covers/agentic.png",
    mediaDark: "/images/projects/publicis/covers/agentic-dark.png",
    type: "image",
    visualLabel: "Agentic design system",
    private: true,
  },
  {
    id: 2,
    title: "From Prompt to Figma",
    metadata: "Design systems · AI workflow",
    description:
      "Anyone can prompt AI agents on the design system, and nothing reaches the system unreviewed.",
    href: "/projects/prompt-to-figma",
    media: "/images/projects/publicis/covers/workflow.png",
    mediaDark: "/images/projects/publicis/covers/workflow-dark.png",
    type: "image",
    visualLabel: "Agentic design workflow",
    private: true,
  },
  {
    id: 3,
    title: "MRCL Drive",
    metadata: "Product design · AI",
    description:
      "One drive for every file that people and AI agents touch, led end to end from research to launch.",
    href: "/projects/mrcl-drive",
    media: "/images/projects/publicis/covers/drive.png",
    mediaDark: "/images/projects/publicis/covers/drive-dark.png",
    type: "image",
    visualLabel: "MRCL Drive",
    private: true,
  },
];

const DropCard = ({ drop }: { drop: Drop }) => {
  const content = (
    <>
      <div className={`drop-image${drop.fit ? ` drop-image--${drop.fit}` : ""}`}>
        {drop.type === "video" && drop.media ? (
          <video
            className={drop.fit ? `drop-media--${drop.fit}` : undefined}
            src={drop.media}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : drop.media && drop.mediaDark ? (
          <>
            <img className="theme-light-only" src={drop.media} alt="" />
            <img className="theme-dark-only" src={drop.mediaDark} alt="" />
          </>
        ) : drop.media ? (
          <img
            className={drop.fit ? `drop-media--${drop.fit}` : undefined}
            src={drop.media}
            alt=""
          />
        ) : (
          <div
            className="drop-placeholder"
            role="img"
            aria-label={`${drop.title} placeholder preview`}
          >
            <span className="drop-placeholder-symbol">
              <ProjectPlaceholderIcon />
            </span>
            <strong>{drop.visualLabel}</strong>
          </div>
        )}
        <div className="drop-overlay" aria-hidden="true">
          <div className="drop-overlay-panel">
            <div className="drop-meta">{drop.metadata}</div>
            <h3>{drop.title}</h3>
            <p>{drop.description}</p>
          </div>
        </div>
      </div>
      <div className="drop-caption">
        <h3>{drop.title}</h3>
        <span className="drop-caption-meta">
          <span>{drop.metadata}</span>
          {drop.private ? <PrivateBadge /> : null}
        </span>
        <p>{drop.description}</p>
      </div>
    </>
  );

  if (drop.external) {
    return (
      <a
        className="drop-card"
        href={drop.href}
        target="_blank"
        rel="noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      className="drop-card"
      to={drop.href}
    >
      {content}
    </Link>
  );
};

const IncomingDrops = () => {
  return (
    <section className="incoming-drops-section" aria-labelledby="selected-work-title">
      <div className="drops-container">
        <div className="drops-header">
          <h2 className="drops-label" id="selected-work-title">
            Selected work
          </h2>
          <Link className="drops-link" to="/projects">
            <span className="cta-text">All work</span>
          </Link>
        </div>
        <div className="drops-grid drops-grid--lead">
          {drops.map((drop) => (
            <DropCard key={drop.id} drop={drop} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IncomingDrops;
