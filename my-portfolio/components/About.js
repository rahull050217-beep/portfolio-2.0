const skills = [
  { group: "Frontend", items: ["React", "Next.js", "HTML5", "CSS3", "JavaScript"] },
  { group: "Backend", items: ["Node.js", "Express", "REST APIs", "Python", "Java"] },
  { group: "Database", items: ["MongoDB", "MySQL"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel"] },
];

const stats = [
  { value: "5+", label: "Projects built" },
  { value: "1+", label: "Years learning" },
  { value: "100%", label: "Passion" },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <p className="section-label">About me</p>
        <h2 className="section-title">
          Turning ideas into <span className="gradient">working products</span>
        </h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm Rahull, a full stack developer from Tirupur. I enjoy
              building web apps end to end, from clean user interfaces to
              the APIs and databases behind them.
            </p>
            <p>
              I'm currently studying advanced React patterns and exploring new
              technologies in the full stack development space.
            </p>

            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <h3>{s.value}</h3>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="skills">
            {skills.map((group) => (
              <div key={group.group} className="skill-card">
                <h4>{group.group}</h4>
                <div className="chips">
                  {group.items.map((item) => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}