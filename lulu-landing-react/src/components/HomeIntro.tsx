import "./HomeIntro.css";

const facts = [
  { value: "10 years", label: "designing and building products" },
  { value: "8 teams", label: "on one shared system" },
];

const HomeIntro = () => {
  return (
    <section className="home-intro" aria-labelledby="home-intro-title">
      <div className="home-intro-rail">
        <h1 id="home-intro-title">
          I build design systems and intelligent product experiences that
          scale.
        </h1>

        <div className="home-intro-today">
          <h2>Today</h2>
          <p>
            I lead design systems at Nurun (Publicis Groupe), shaping the
            foundations, interaction patterns and guardrails that enable
            designers, engineers and AI agents to build consistent, accessible
            experiences.
          </p>
          <p>
            My work spans product strategy, design engineering and end-to-end
            product design. I lead teams, turn complex problems into reusable
            solutions and prototype in code to validate what works.
          </p>
        </div>

        <dl className="home-intro-facts">
          {facts.map((fact) => (
            <div className="home-intro-fact" key={fact.value}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default HomeIntro;
