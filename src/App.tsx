import Section from "./components/Section";
import NavMenu from "./components/NavMenu";
import ThemeToggle from "./components/ThemeToggle";
import {
  profile,
  summary,
  showExperience,
  experience,
  projects,
  education,
  skills,
  languages,
  hobbies,
} from "./data/resume";

const menu = [
  { id: "summary", label: "Summary" },
  ...(showExperience ? [{ id: "experience", label: "Experience" }] : []),
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "languages", label: "Languages" },
  { id: "hobbies", label: "Free time" },
];

function App() {
  return (
    <>
      <header className="topbar">
        <NavMenu items={menu} />
        <div className="identity">
          <h1>{profile.name}</h1>
          <p>{profile.title}</p>
        </div>
        <ThemeToggle />
      </header>

      <div className="layout">
        <aside className="side">
          <Section id="skills" title="Skills">
            {skills.map((group) => (
              <div key={group.label} className="skill-group">
                <h3>{group.label}</h3>
                <ul className="tags">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          <Section id="languages" title="Languages">
            <ul className="plain">
              {languages.map((l) => (
                <li key={l.language}>
                  <strong>{l.language}</strong>
                  <span className="meta">{l.level}</span>
                </li>
              ))}
            </ul>
          </Section>
        </aside>

        <main className="center">
          <Section id="summary" title="Summary">
            <p>{summary}</p>
          </Section>

          {showExperience && (
            <Section id="experience" title="Experience">
              {experience.map((job) => (
                <article key={`${job.company}-${job.period}`}>
                  <h3>
                    {job.role} · {job.company}
                  </h3>
                  <p className="meta">
                    {job.location} | {job.period}
                  </p>
                  <ul className="plain bullets">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </Section>
          )}

          <Section id="projects" title="Projects">
            {projects.map((project) => (
              <article key={project.name}>
                <h3>
                  <a href={project.link} target="_blank" rel="noreferrer">
                    {project.name} ↗
                  </a>
                </h3>
                <p className="meta">{project.context}</p>
                <p>{project.description}</p>
                <ul className="tags">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </Section>

          <Section id="education" title="Education">
            {education.map((item) => (
              <article key={item.school + item.period}>
                <h3>{item.school}</h3>
                <p className="meta">
                  {item.degree} | {item.location} | {item.period}
                </p>
              </article>
            ))}
          </Section>
        </main>

        <aside className="side">
          <Section id="hobbies" title="Free time">
            <ul className="plain">
              {hobbies.map((hobby) => (
                <li key={hobby.name}>
                  <strong>{hobby.name}</strong>
                  <span className="meta">{hobby.description}</span>
                </li>
              ))}
            </ul>
          </Section>
        </aside>
      </div>

      <footer className="footbar">
        {profile.emails.map((email) => (
          <a key={email} href={`mailto:${email}`}>
            {email}
          </a>
        ))}
        <span>{profile.location}</span>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </footer>
    </>
  );
}

export default App;