import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import { ArrowRightIcon } from "../components/icons/StandardIcons";
import Navigation from "../components/Navigation";
import type { Project, StoryImage } from "../data/projects";
import { activeCaseStudySlugs, allProjects } from "../data/projects";
import "./ProjectDetailPage.css";
import "./StoryCaseStudyPage.css";

const isActiveCaseStudy = (project: Project) =>
  activeCaseStudySlugs.some((activeSlug) => activeSlug === project.slug);

const hasCaseStudyPage = (project: Project) =>
  Boolean(project.detail || project.story || project.protected);

/* An iframe drawn at a fixed desktop width, scaled down to fit its frame,
   so a page with a desktop layout keeps it inside the case study. */
const ScaledFrame = ({ src, title, renderWidth }: { src: string; title: string; renderWidth: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: renderWidth, h: renderWidth * 0.625 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const scale = Math.min(1, box.w / renderWidth);
  return (
    <div className="story-embed-frame" ref={ref}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="fullscreen"
        style={{
          width: `${renderWidth}px`,
          height: `${box.h / scale}px`,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
        }}
      />
    </div>
  );
};

/* Shown until a real image is added: set `image` on the StoryImage to replace it. */
const ImagePlaceholder = ({ media }: { media: StoryImage }) => (
  <div className="story-figure-frame story-placeholder" role="img" aria-label={media.alt}>
    <span className="story-placeholder-tag">Image coming soon</span>
    <strong>{media.placeholder ?? media.alt}</strong>
  </div>
);

/* Shows the dark version of an image in dark mode when one exists. */
const ThemedImage = ({ media }: { media: StoryImage }) =>
  media.imageDark ? (
    <>
      <img className="theme-light-only" src={media.image} alt={media.alt} loading="lazy" />
      <img className="theme-dark-only" src={media.imageDark} alt={media.alt} loading="lazy" />
    </>
  ) : (
    <img src={media.image} alt={media.alt} loading="lazy" />
  );

const StoryFigure = ({
  media,
  className = "",
}: {
  media: StoryImage;
  className?: string;
}) => (
  <figure className={`story-figure ${className}`}>
    {media.image ? (
      <div className="story-figure-frame">
        <ThemedImage media={media} />
      </div>
    ) : (
      <ImagePlaceholder media={media} />
    )}
    {media.caption ? <figcaption>{media.caption}</figcaption> : null}
  </figure>
);

const SectionHeader = ({
  eyebrow,
  heading,
  id,
}: {
  eyebrow: string;
  heading: string;
  id: string;
}) => (
  <header className="story-section-header">
    <p className="projects-eyebrow">{eyebrow}</p>
    <h2 id={id}>{heading}</h2>
  </header>
);

const StoryCaseStudyPage = ({ project }: { project: Project }) => {
  const story = project.story;

  if (!story) {
    return null;
  }

  const activeProjects = allProjects.filter(
    (item) => isActiveCaseStudy(item) && hasCaseStudyPage(item),
  );
  const nextProject =
    activeProjects.find((item) => item.slug === story.nextProjectSlug) ??
    activeProjects.find((item) => item.slug !== project.slug);

  return (
    <>
      <Navigation />
      <main id="main" className="project-detail-page story-page">
        <article className="project-detail-rail story-rail">
          {/* Depth 1: the 30-second skim */}
          <header className="project-detail-header story-hero">
            <nav className="project-detail-breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link to="/projects">Projects</Link>
                </li>
                <li aria-current="page">{project.title}</li>
              </ol>
            </nav>
            <div className="project-detail-intro story-intro">
              <h1>{story.headline}</h1>
              <p>{story.outcomeLine}</p>
            </div>
          </header>

          <section className="story-compare" aria-label="Before and after">
            <div
              className={`story-compare-grid${story.hero.before ? "" : " story-compare-grid--single"}`}
            >
              {story.hero.before ? (
                <div className="story-compare-item">
                  <p className="story-compare-label">
                    {story.hero.before.label ?? "Before"}
                  </p>
                  <StoryFigure media={story.hero.before} />
                </div>
              ) : null}
              <div className="story-compare-item story-compare-item--after">
                <p className="story-compare-label">
                  {story.hero.after.label ?? "After"}
                </p>
                <StoryFigure media={story.hero.after} />
              </div>
            </div>
            {story.hero.caption ? (
              <p className="story-compare-caption">{story.hero.caption}</p>
            ) : null}
          </section>

          <section className="story-snapshot" aria-label="Project snapshot">
            <dl className="project-detail-meta story-snapshot-meta">
              {story.snapshot.meta.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="story-stats">
              {story.snapshot.stats.map((stat) => (
                <div key={stat.label} className="story-stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Depth 2: the story */}
          <section className="story-section story-problem" aria-labelledby="story-problem">
            <SectionHeader eyebrow="The problem" heading={story.problem.heading} id="story-problem" />
            <div className="story-problem-layout">
              <div className="story-copy">
                {story.problem.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <ol className="story-callout-list">
                  {story.problem.callouts.map((callout, index) => (
                    <li key={callout.title}>
                      <span className="story-callout-number" aria-hidden="true">
                        {index + 1}
                      </span>
                      <span>
                        <strong>{callout.title}.</strong> {callout.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <figure className="story-figure story-annotated">
                {story.problem.image.image ? (
                <div className="story-figure-frame">
                  <ThemedImage media={story.problem.image} />
                  {story.problem.callouts.map((callout, index) =>
                    callout.x || callout.y ? (
                    <span
                      key={callout.title}
                      className="story-callout-marker"
                      style={{ left: `${callout.x}%`, top: `${callout.y}%` }}
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    ) : null,
                  )}
                </div>
                ) : (
                  <ImagePlaceholder media={story.problem.image} />
                )}
                {story.problem.image.caption ? (
                  <figcaption>{story.problem.image.caption}</figcaption>
                ) : null}
              </figure>
            </div>
          </section>

          <section className="story-section story-insight" aria-labelledby="story-insight">
            <SectionHeader eyebrow="The insight" heading={story.insight.heading} id="story-insight" />
            <p className="story-statement">{story.insight.statement}</p>
            <div className="story-copy">
              {story.insight.body?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {story.insight.image ? (
              <StoryFigure media={story.insight.image} className="story-figure--light" />
            ) : null}
          </section>

          <section className="story-section story-decisions" aria-labelledby="story-decisions">
            <SectionHeader eyebrow="Key decisions" heading={story.decisions.heading} id="story-decisions" />
            {story.decisions.intro ? <p className="story-lead">{story.decisions.intro}</p> : null}
            <div className="story-decision-grid">
              {story.decisions.items.map((decision) => (
                <article key={decision.question} className="story-decision">
                  <p className="projects-eyebrow">{decision.question}</p>
                  <h3>{decision.choice}</h3>
                  <dl>
                    <div>
                      <dt>Why</dt>
                      <dd>{decision.why}</dd>
                    </div>
                    <div>
                      <dt>The cost</dt>
                      <dd>{decision.cost}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <section className="story-section story-leadership" aria-labelledby="story-leadership">
            <SectionHeader eyebrow="My role" heading={story.leadership.heading} id="story-leadership" />
            <div className="story-copy">
              {story.leadership.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="story-leadership-list">
              {story.leadership.items.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="story-section story-walkthrough" aria-labelledby="story-walkthrough">
            <SectionHeader
              eyebrow={story.walkthrough.eyebrow ?? "In action"}
              heading={story.walkthrough.heading}
              id="story-walkthrough"
            />
            {story.walkthrough.intro ? <p className="story-lead">{story.walkthrough.intro}</p> : null}
            {story.walkthrough.embed ? (
              <div className="story-embed">
                {story.walkthrough.embed.renderWidth ? (
                  <ScaledFrame
                    src={story.walkthrough.embed.src}
                    title={story.walkthrough.embed.title}
                    renderWidth={story.walkthrough.embed.renderWidth}
                  />
                ) : (
                  <div className="story-embed-frame">
                    <iframe
                      src={story.walkthrough.embed.src}
                      title={story.walkthrough.embed.title}
                      loading="lazy"
                      allow="fullscreen"
                    />
                  </div>
                )}
                <div className="story-embed-bar">
                  {story.walkthrough.embed.note ? <span>{story.walkthrough.embed.note}</span> : null}
                  <a
                    href={story.walkthrough.embed.openSrc ?? story.walkthrough.embed.src}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open full screen
                  </a>
                </div>
                <p className="story-embed-mobile">
                  The interactive prototype is built for desktop.{" "}
                  <a
                    href={story.walkthrough.embed.openSrc ?? story.walkthrough.embed.src}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open it anyway
                  </a>
                </p>
              </div>
            ) : null}
            <ol className="story-steps">
              {story.walkthrough.steps.map((step, index) => (
                <li key={step.title} className="story-step">
                  <div className="story-step-copy">
                    <span className="story-step-number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                  <StoryFigure media={step.image} />
                </li>
              ))}
            </ol>
          </section>

          {story.gallery ? (
            <section className="story-section story-gallery" aria-labelledby="story-gallery">
              <SectionHeader
                eyebrow={story.gallery.eyebrow ?? "More work"}
                heading={story.gallery.heading}
                id="story-gallery"
              />
              {story.gallery.intro ? <p className="story-lead">{story.gallery.intro}</p> : null}
              <div className="story-gallery-grid">
                {story.gallery.items.map((item) => (
                  <a
                    key={item.title}
                    className="story-gallery-card"
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <StoryFigure media={item.image} />
                    <span className="story-gallery-copy">
                      <span className="story-gallery-title">
                        {item.title}
                        <span className="story-gallery-open">Open prototype ↗</span>
                      </span>
                      <span className="story-gallery-description">{item.description}</span>
                      {item.credit ? (
                        <span className="story-gallery-credit">{item.credit}</span>
                      ) : null}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ) : null}

          <section className="story-section story-impact" aria-labelledby="story-impact">
            <SectionHeader eyebrow="Impact" heading={story.impact.heading} id="story-impact" />
            {story.impact.note ? <p className="story-note">{story.impact.note}</p> : null}
            <div className="story-impact-grid">
              {story.impact.items.map((item) => (
                <div key={item.label} className="story-impact-item">
                  <strong>{item.value}</strong>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Depth 3: the deep dive, collapsed by default */}
          <section className="story-section story-details" aria-labelledby="story-details">
            <SectionHeader eyebrow="Deep dive" heading={story.details.heading} id="story-details" />
            {story.details.intro ? <p className="story-lead">{story.details.intro}</p> : null}
            <div className="story-detail-list">
              {story.details.items.map((item) => (
                <details key={item.title} className="story-detail">
                  <summary>
                    <span className="story-detail-title">{item.title}</span>
                    {item.summary ? (
                      <span className="story-detail-summary">{item.summary}</span>
                    ) : null}
                    <span className="story-detail-icon" aria-hidden="true" />
                  </summary>
                  <div className="story-detail-body">
                    {item.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {item.list ? (
                      <ul>
                        {item.list.map((entry) => (
                          <li key={entry}>{entry}</li>
                        ))}
                      </ul>
                    ) : null}
                    {item.images?.length ? (
                      <div
                        className={`story-detail-media${item.images.length > 1 ? " story-detail-media--grid" : ""}`}
                      >
                        {item.images.map((media) => (
                          <StoryFigure key={media.image} media={media} />
                        ))}
                      </div>
                    ) : null}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className="story-section story-reflection" aria-labelledby="story-reflection">
            <SectionHeader eyebrow="Reflection" heading="What I learned" id="story-reflection" />
            <div className="story-reflection-grid">
              <div>
                <h3>The lesson</h3>
                <p>{story.reflection.learned}</p>
              </div>
              {story.reflection.differently ? (
                <div>
                  <h3>What I'd do differently</h3>
                  <p>{story.reflection.differently}</p>
                </div>
              ) : null}
              {story.reflection.next?.length ? (
                <div>
                  <h3>What's next</h3>
                  <ul>
                    {story.reflection.next.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>

          {story.closingStatement ? (
            <blockquote className="project-detail-closing">{story.closingStatement}</blockquote>
          ) : null}

          {nextProject ? (
            <Link className="project-detail-next" to={`/projects/${nextProject.slug}`}>
              <span>
                <span className="projects-eyebrow">Next project</span>
                <strong>{nextProject.title}</strong>
                <span>{nextProject.description}</span>
              </span>
              <span className="project-arrow" aria-hidden="true">
                <ArrowRightIcon className="project-arrow-icon" />
              </span>
            </Link>
          ) : null}
        </article>
      </main>
      <Footer />
    </>
  );
};

export default StoryCaseStudyPage;
