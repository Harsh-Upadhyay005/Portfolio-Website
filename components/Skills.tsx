import { Repositories } from "./PortfolioPanels";

const profile = "https://github.com/Harsh-Upadhyay005";
const stack = [
  "TypeScript", "React", "Next.js", "Node.js", "Express", "Python", "FastAPI",
  "PostgreSQL", "MongoDB", "Tailwind CSS", "Docker", "WebRTC", "Supabase", "AWS", "Scikit-Learn",
];

async function getActivity() {
  try {
    const response = await fetch("https://github.com/users/Harsh-Upadhyay005/contributions", {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return [];
    const html = await response.text();
    // GitHub groups calendar cells by weekday, so restore chronological order.
    const cells = /data-date="([\d-]+)"[^>]*data-level="([0-4])"/g;
    return Array.from(html.matchAll(cells), ([, date, level]) => ({ date, level }))
      .sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return [];
  }
}

export default async function Activity() {
  const activity = await getActivity();
  return (
    <section id="activity">
      <h2>GitHub activity &amp; stack</h2>
      <div className="surface contributions">
        <h3>Contribution history</h3>
        <div className="activity-grid" aria-hidden="true">
          {activity.map(({date, level}) => {
            return (
              <i
                key={date}
                title={date}
                style={{ background: `var(--day-${level})` }}
              />
            );
          })}
        </div>

        <small className="block text-[13px] font-semibold text-[var(--sub)]">
          <a href={profile} target="_blank" rel="noreferrer">See my GitHub ↗</a>
        </small>

        <ul id="skills" aria-label="Technical skills" className="mt-5 flex scroll-mt-24 flex-wrap gap-2 border-t border-[var(--line)] pt-4">
          {stack.map(tech => (
            <li key={tech} className="rounded-xl border border-[var(--line)] bg-[var(--field)] px-2.5 py-1 text-xs font-bold">
              {tech}
            </li>
          ))}
        </ul>
        <h3 className="mt-8">Selected repositories</h3>
        <Repositories />
      </div>
    </section>
  );
}
