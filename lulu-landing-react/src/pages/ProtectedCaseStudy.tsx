import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navigation from "../components/Navigation";
import { LockIcon } from "../components/PrivateBadge";
import type { Project, StoryCaseStudy } from "../data/projects";
import {
  WrongPasswordError,
  forgetPassword,
  rememberPassword,
  rememberedPassword,
  unlockCaseStudy,
} from "../lib/protectedCaseStudy";
import StoryCaseStudyPage from "./StoryCaseStudyPage";
import "./ProjectDetailPage.css";
import "./StoryCaseStudyPage.css";
import "./ProtectedCaseStudy.css";

type Status = "checking" | "locked" | "unlocking" | "open" | "unavailable";

const CONTACT_EMAIL = "destinyihejirika@gmail.com";

/* Keeps a locked case study out of search results while the gate is showing. */
const useNoIndex = () => {
  useEffect(() => {
    const tag = document.createElement("meta");
    tag.name = "robots";
    tag.content = "noindex, nofollow";
    document.head.appendChild(tag);
    return () => tag.remove();
  }, []);
};

const ProtectedCaseStudy = ({ project }: { project: Project }) => {
  const remembered = rememberedPassword();
  const [status, setStatus] = useState<Status>(remembered ? "checking" : "locked");
  const [story, setStory] = useState<StoryCaseStudy | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const errorId = useId();
  useNoIndex();

  /* A password typed earlier in this tab opens the next case study without asking again. */
  useEffect(() => {
    if (!remembered) return;
    let cancelled = false;
    unlockCaseStudy(project.slug, remembered)
      .then((opened) => {
        if (cancelled) return;
        setStory(opened);
        setStatus("open");
      })
      .catch(() => {
        if (cancelled) return;
        forgetPassword();
        setStatus("locked");
      });
    return () => {
      cancelled = true;
    };
  }, [project.slug, remembered]);

  /* After a wrong password, put the cursor back in the box so they can retype. */
  useEffect(() => {
    if (attempts > 0) inputRef.current?.select();
  }, [attempts]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!password.trim()) {
      setError("Enter the password to continue.");
      return;
    }
    setError("");
    setStatus("unlocking");
    try {
      const opened = await unlockCaseStudy(project.slug, password.trim());
      rememberPassword(password.trim());
      setStory(opened);
      setStatus("open");
      window.scrollTo(0, 0);
    } catch (unlockError) {
      if (unlockError instanceof WrongPasswordError) {
        setError("That password didn't work. Check it and try again.");
        setAttempts((count) => count + 1);
        setStatus("locked");
      } else {
        setStatus("unavailable");
      }
    }
  };

  if (status === "open" && story) {
    return <StoryCaseStudyPage project={{ ...project, story }} />;
  }

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Password for the ${project.title} case study`,
  )}`;

  return (
    <>
      <Navigation />
      <main id="main" className="project-detail-page gate-page">
        <section
          className={`gate${attempts > 0 ? " gate--retry" : ""}`}
          key={attempts}
          aria-labelledby={`${inputId}-title`}
        >
          <span className="gate-lock" aria-hidden="true">
            <LockIcon className="gate-lock-icon" />
          </span>
          <p className="projects-eyebrow">Private case study</p>
          <h1 id={`${inputId}-title`} className="gate-title">
            {project.title}
          </h1>

          {status === "checking" ? (
            <p className="gate-help" role="status">
              Opening the case study…
            </p>
          ) : status === "unavailable" ? (
            <p className="gate-help" role="alert">
              This case study can't be opened right now. Please try again later, or{" "}
              <a href={mailto}>email me</a>.
            </p>
          ) : (
            <>
              <p className="gate-help">
                This work is under NDA. Enter the password I sent you to read it.
              </p>
              <form className="gate-form" onSubmit={submit} noValidate>
                <label className="sr-only" htmlFor={inputId}>
                  Password
                </label>
                <div className="gate-row">
                  <input
                    ref={inputRef}
                    id={inputId}
                    className="gate-input"
                    type="password"
                    placeholder="Password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    disabled={status === "unlocking"}
                  />
                  <button className="gate-button" type="submit" disabled={status === "unlocking"}>
                    <LockIcon className="gate-button-icon" />
                    <span className="gate-button-text">
                      {status === "unlocking" ? "Unlocking…" : "Unlock"}
                    </span>
                  </button>
                </div>
                {error ? (
                  <p id={errorId} className="gate-error" role="alert">
                    {error}
                  </p>
                ) : null}
              </form>
              <p className="gate-request">
                Don't have the password? <a href={mailto}>Email me for access</a>
              </p>
              <Link className="gate-back" to="/projects">
                Back to all work
              </Link>
            </>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProtectedCaseStudy;
