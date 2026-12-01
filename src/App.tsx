import Section from "./components/Section";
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

function App() {
  return (
    <>
      <header>
        <h1>{profile.name}</h1>
        <p>{profile.title}</p>
        <p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a> · {profile.location} ·{" "}
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </p>
      </header>

      <main>
        <Section title="Summary">
          <p>{summary}</p>
        </Section>

        {showExperience && (
          <Section title="Experience">
            {experience.map((job) => (
              <article key={`${job.company}-${job.period}`}>
                <h3>
                  {job.role} · {job.company}
                </h3>
                <p>
                  {job.location} | {job.period}
                </p>
                <ul>
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </Section>
        )}

        <Section title="Projects">
          {projects.map((project) => (
            <article key={project.name}>
              <h3>
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.name}
                </a>{" "}
                <small>({project.context})</small>
              </h3>
              <p>{project.description}</p>
              <p>{project.tech.join(" · ")}</p>
            </article>
          ))}
        </Section>

        <Section title="Education">
          {education.map((item) => (
            <article key={item.school + item.period}>
              <h3>{item.school}</h3>
              <p>
                {item.degree} | {item.location} | {item.period}
              </p>
            </article>
          ))}
        </Section>

        <Section title="Skills">
          <dl>
            {skills.map((group) => (
              <div key={group.label}>
                <dt>{group.label}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Languages">
          <ul>
            {languages.map((l) => (
              <li key={l.language}>
                {l.language}: {l.level}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Free time">
          <ul>
            {hobbies.map((hobby) => (
              <li key={hobby.name}>
                <strong>{hobby.name}</strong>: {hobby.description}
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </>
  );
}

export default App;