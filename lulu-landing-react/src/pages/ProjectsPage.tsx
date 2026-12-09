import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import GitHubContributions from "../components/projects/GitHubContributions";
import PrivateBadge from "../components/PrivateBadge";
import ProjectVisual from "../components/projects/ProjectVisual";
import {
  activeCaseStudySlugs,
  allProjects,
  workTopics,
  type Project,
  type WorkTopic,
} from "../data/projects";
import { portfolioCaseStudies } from "../data/portfolioResources";
import "./ProjectsPage.css";
import "./WorkPage.css";

type Filter = "All" | WorkTopic;

type SideProject = {
  title: string;
  description: string;
  url: string;
  avatar: string;
};

const sideProjects: SideProject[] = [
  {
    title: "TLDR Books",
    description:
      "Key insights from best-selling nonfiction books, designed for faster reading and listening.",
    url: "https://tldrbook.app/",
    avatar: "/images/tldr-books-avatar.png",
  },
  {
    title: "Deska",
    description:
      "A pre-owned device marketplace for buying quality used phones and selling devices with ease.",
    url: "https://deskatech.com/app",
    avatar: "/images/deska-avatar.svg",
  },
];

/* Flagship case studies get the large rows; the rest of the active case
   studies fill the grid. */
const FLAGSHIP_COUNT = 3;

const matches = (filter: Filter, topics?: readonly WorkTopic[]) =>
  filter === "All" || Boolean(topics?.includes(filter));

const companyOf = (project: Project) =>
  project.company ?? project.category.split("·")[0].trim();

const ArrowIcon = () => (
  <svg className="work-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const ExternalIcon = () => (
  <svg className="work-arrow work-arrow--external" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

const WorkRow = ({ project, index }: { project: Project; index: number }) => (
  <Link
    to={`/projects/${project.slug}`}
    className={`work-row${index % 2 === 1 ? " work-row--flip" : ""}`}
  >
    <div className="work-media work-row-media">
      <ProjectVisual project={project} />
    </div>
    <div className="work-row-copy">
      <p className="work-meta">
        <span>{companyOf(project)}</span>
        <span aria-hidden="true">·</span>
        <span>{project.year}</span>
        {project.protected ? (
          <>
            <span aria-hidden="true">·</span>
            <PrivateBadge />
          </>
        ) : null}
      </p>
      <h3 className="work-title">{project.title}</h3>
      <p className="work-description">{project.description}</p>
      {project.highlight ? (
        <p className="work-highlight">
          <strong>{project.highlight.value}</strong>
          <span>{project.highlight.label}</span>
        </p>
      ) : null}
      <span className="work-cta">
        Read case study
        <ArrowIcon />
      </span>
    </div>
  </Link>
);

const WorkCard = ({ project }: { project: Project }) => (
  <Link to={`/projects/${project.slug}`} className="work-card">
    <div className="work-media work-card-media">
      <ProjectVisual project={project} />
    </div>
    <div className="work-card-copy">
      <p className="work-meta">
        <span>{companyOf(project)}</span>
        <span aria-hidden="true">·</span>
        <span>{project.year}</span>
        {project.protected ? (
          <>
            <span aria-hidden="true">·</span>
            <PrivateBadge />
          </>
        ) : null}
      </p>
      <h3 className="work-title work-title--small">
        {project.title}
        <ArrowIcon />
      </h3>
      <p className="work-description work-description--clamp">
        {project.description}
      </p>
    </div>
  </Link>
);

const ListHeading = ({ id, title, note }: { id: string; title: string; note?: string }) => (
  <div className="work-list-heading">
    <h2 id={id}>{title}</h2>
    {note ? <p>{note}</p> : null}
  </div>
);

const ProjectsPage = () => {
  const [filter, setFilter] = useState<Filter>("All");

  const activeProjects = activeCaseStudySlugs
    .map((slug) => allProjects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
  const flagships = activeProjects
    .slice(0, FLAGSHIP_COUNT)
    .filter((project) => matches(filter, project.topics));
  const moreWork = activeProjects
    .slice(FLAGSHIP_COUNT)
    .filter((project) => matches(filter, project.topics));
  const earlierWork = portfolioCaseStudies.filter((study) =>
    matches(filter, study.topics),
  );
  const inProgress = allProjects.filter(
    (project) => project.comingSoon && matches(filter, project.topics),
  );
  const showSide = filter === "All";
  const nothing =
    !flagships.length && !moreWork.length && !earlierWork.length && !inProgress.length;

  return (
    <>
      <Navigation />
      <main id="main" className="work-page">
        <div className="work-rail">
          <header className="work-header">
            <p className="work-eyebrow">Work</p>
            <h1>Design systems for people and AI agents.</h1>
            <p className="work-intro">
              I lead design systems that designers, engineers and AI agents can
              all build with, and I lead AI products end to end, from research
              to launch.
            </p>
            <div className="work-filters" role="group" aria-label="Filter work by topic">
              {(["All", ...workTopics] as Filter[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  className="work-filter"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </header>

          {flagships.length ? (
            <section className="work-section" aria-labelledby="work-featured">
              <h2 id="work-featured" className="work-section-label">
                Featured case studies
              </h2>
              <div className="work-rows">
                {flagships.map((project, index) => (
                  <WorkRow key={project.slug} project={project} index={index} />
                ))}
              </div>
            </section>
          ) : null}

          {moreWork.length ? (
            <section className="work-section" aria-labelledby="work-more">
              <h2 id="work-more" className="work-section-label">
                More case studies
              </h2>
              <div className="work-grid">
                {moreWork.map((project) => (
                  <WorkCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          ) : null}

          {earlierWork.length ? (
            <section className="work-section" aria-labelledby="work-earlier">
              <ListHeading id="work-earlier" title="Earlier work" note="Summaries here; full case studies on request." />
              <ul className="work-list">
                {earlierWork.map((study) => (
                  <li key={study.title} className="work-list-item">
                    <span className="work-list-thumb" aria-hidden="true">
                      <img src={study.image} alt="" loading="lazy" />
                    </span>
                    <span className="work-list-copy">
                      <span className="work-list-title">{study.title}</span>
                      <span className="work-list-description">{study.description}</span>
                    </span>
                    <span className="work-list-type">{study.eyebrow}</span>
                    <span className="work-status">On request</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {inProgress.length ? (
            <section className="work-section" aria-labelledby="work-progress">
              <ListHeading id="work-progress" title="In progress" />
              <ul className="work-list">
                {inProgress.map((project) => (
                  <li key={project.slug} className="work-list-item">
                    <span className="work-list-thumb" aria-hidden="true">
                      <ProjectVisual project={project} />
                    </span>
                    <span className="work-list-copy">
                      <span className="work-list-title">{project.title}</span>
                      <span className="work-list-description">{project.description}</span>
                    </span>
                    <span className="work-list-type">{companyOf(project)}</span>
                    <span className="work-status">Coming soon</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {showSide ? (
            <section className="work-section" aria-labelledby="work-side">
              <ListHeading id="work-side" title="Side projects" />
              <ul className="work-list">
                {sideProjects.map((project) => (
                  <li key={project.url}>
                    <a
                      className="work-list-item work-list-item--link"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="work-list-thumb work-list-thumb--icon" aria-hidden="true">
                        <img src={project.avatar} alt="" loading="lazy" />
                      </span>
                      <span className="work-list-copy">
                        <span className="work-list-title">{project.title}</span>
                        <span className="work-list-description">{project.description}</span>
                      </span>
                      <span className="work-list-type">Live product</span>
                      <ExternalIcon />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="work-github">
                <GitHubContributions />
              </div>
            </section>
          ) : null}

          {nothing ? (
            <p className="work-empty">Nothing here yet for this topic.</p>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProjectsPage;
