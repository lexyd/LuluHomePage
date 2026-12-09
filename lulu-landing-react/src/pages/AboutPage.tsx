import Footer from "../components/Footer";
import { ExternalLinkIcon } from "../components/icons/StandardIcons";
import Navigation from "../components/Navigation";
import "./AboutPage.css";

const youtubeUrl = "https://www.youtube.com/@Designwithdestiny";

const values = [
  {
    title: "Craft",
    copy: "Taste, interaction, motion, and the small details that make an experience feel considered.",
  },
  {
    title: "Accessibility",
    copy: "Good products should work for more people, not fewer. I try to build accessibility into the product from the start, not add it at the end.",
  },
  {
    title: "Growing people",
    copy: "I love sharing what I learn: in office hours, in training sessions, through mentoring and on YouTube. The best systems teams I've seen make everyone around them better.",
    link: youtubeUrl,
  },
];

const AboutPage = () => {
  return (
    <>
      <Navigation />
      <main id="main" className="about-page">
        <section className="about-essay" aria-labelledby="about-title">
          <div className="about-rail">
            <h1 id="about-title">About</h1>

            <div className="about-copy">
              <p>
                I'm Destiny, a product design leader. I build design systems
                that people and AI agents can both build with, and I lead
                products end to end. I care about how things are made, how they
                feel to use, and whether they hold up once they ship.
              </p>

              <p>
                I started on the technical side, spending 3 years building
                software. But the more I built, the more I found myself wanting
                to change the experiences I was being asked to implement - the
                interactions, the details, and how the product actually felt.
              </p>

              <blockquote>
                <p>
                  Design should exist beyond the canvas. The best work holds up
                  in the product, in the code, and in the hands of the people
                  using it.
                </p>
              </blockquote>

              <p>
                So I learned design, and I've spent the 7 years since in design,
                6 of them on design systems. Today, that intersection is where I'm most
                comfortable: shaping the experience, making the design
                decisions, and going into the code when I need to prove an idea
                works. That's why I ended up in design systems: it's the place
                where design decisions become code that many teams build on.
              </p>

              <p>
                In my current role, I lead design systems and design operations
                for 8 teams.
                Most of that job isn't drawing components. It's deciding what
                belongs in the system, running the office hours and training
                that help teams use it well, and making sure designers,
                engineers and AI agents all build from the same source.
              </p>

              <p className="about-bridge">
                That way of working has shaped what I care about most.
              </p>

              <section
                className="about-values"
                aria-labelledby="about-values-title"
              >
                <h2 id="about-values-title">What matters to me</h2>
                <div className="about-values-grid">
                  {values.map((value) => (
                    <section className="about-note" key={value.title}>
                      <h3>{value.title}</h3>
                      <p>{value.copy}</p>
                      {value.link ? (
                        <a href={value.link} target="_blank" rel="noreferrer">
                          Watch on YouTube
                          <ExternalLinkIcon className="about-link-icon" />
                        </a>
                      ) : null}
                    </section>
                  ))}
                </div>
              </section>

              <p className="about-bridge">
                That curiosity doesn't really switch off when I close the
                laptop.
              </p>

              <h2>Away from the screen</h2>

              <p>I'm usually behind a camera or moving.</p>

              <p>
                Videography scratches the same itch as motion design for me:
                timing, composition, storytelling, and making something feel
                right.
              </p>

              <p>
                I also run and train regularly. I'm working toward my first half
                marathon, with an Ironman as the longer-term goal. I like having
                something difficult to work toward.
              </p>

              <h2>Always learning. Always building.</h2>

              <p>
                Whether it's a product, a skill, a story, or the next finish
                line, I'm happiest when I'm making something better than it was
                yesterday.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
