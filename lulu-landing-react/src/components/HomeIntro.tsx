import "./HomeIntro.css";

const facts = [
  { value: "10 years", label: "across engineering and design" },
  { value: "6 years", label: "in design systems" },
  { value: "8 teams", label: "on one shared system" },
];

const HomeIntro = () => {
  return (
    <section className="home-intro" aria-labelledby="home-intro-title">
      <div className="home-intro-rail">
        <h1 id="home-intro-title">
          Product design leader. I build design systems for people and AI
          agents, and lead products end to end.
        </h1>

        <div className="home-intro-today">
          <h2>Today</h2>
          <p>
            I lead design systems and design operations at Nurun (Publicis). I
            made our design system agentic, so AI agents build on-brand UI
            straight from a prompt, through to prototype or production. Product
            managers iterate faster, and designers test more use cases and edge
            cases before anything ships. I also run the intake, office hours and
            training that keep teams on one system, and I lead products end to
            end. I still prototype in code to prove things work.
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
