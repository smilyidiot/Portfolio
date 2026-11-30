import { useOutletContext, Link } from 'react-router-dom'
import { profile, languages, hobbies } from '../data/resume.js'

function MailIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34v-7.2H5.96v7.2h2.38zM7.15 10.1a1.38 1.38 0 1 0 0-2.76 1.38 1.38 0 0 0 0 2.76zm11.19 8.24v-3.95c0-2.11-.45-3.74-2.92-3.74-1.19 0-1.99.65-2.31 1.27h-.03v-1.08h-2.28v7.2h2.38v-3.56c0-.94.18-1.85 1.34-1.85 1.15 0 1.16 1.07 1.16 1.91v3.5h2.39z" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.16 2.82 4.12 2.15v-1.16c-2.53-.29-5.19-1.27-5.19-5.5 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.43 3.05-1.15 3.05-1.15.61 1.56.23 2.71.11 3 .72.78 1.16 1.78 1.16 3 0 4.24-2.67 5.2-5.21 5.48v1.19c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9z" />
    </svg>
  )
}


export default function Home() {
  const { openDrawer } = useOutletContext()

  return (
    <section className="mx-auto max-w-5xl px-5 pb-16 pt-14 md:pt-20">
      {/* Intro */}
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand dark:text-brand-dark">
        {profile.location}
      </p>
      <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
        Hi, I’m {profile.name.split(' ')[0]}.
      </h1>
      <p className="mt-3 text-lg font-semibold text-slate-600 dark:text-slate-300 md:text-2xl">
        {profile.title}
      </p>

      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
        {profile.summary}
      </p>

      {/* Primary actions */}
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={openDrawer}
          className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 dark:bg-brand-dark dark:text-slate-950 dark:hover:bg-blue-300"
        >
          View details
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-dark dark:hover:text-brand-dark"
        >
          <MailIcon /> Email
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-dark dark:hover:text-brand-dark"
        >
          <LinkedInIcon /> LinkedIn
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-dark dark:hover:text-brand-dark"
        >
          <GitHubIcon /> GitHub
        </a>
      </div>

      {/* Personal: languages + hobbies */}
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-1 font-bold text-brand dark:text-brand-dark">Languages</h2>
          <p className="mb-4 text-xs font-medium text-slate-400 dark:text-slate-500">{languages.note}</p>
          <div className="flex flex-wrap gap-2">
            {languages.items.map((lang) => (
              <span
                key={lang}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 font-bold text-brand dark:text-brand-dark">Hobbies</h2>
          <div className="flex flex-wrap gap-2">
            {hobbies.map((h) => (
              <span
                key={h.label}
                className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <span>{h.icon}</span> {h.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 text-sm text-slate-500 dark:text-slate-400">
        Explore more via the{' '}
        <button onClick={openDrawer} className="font-semibold text-brand hover:underline dark:text-brand-dark">
          menu
        </button>{' '}
        — or jump straight to{' '}
        <Link to="/projects" className="font-semibold text-brand hover:underline dark:text-brand-dark">
          my projects
        </Link>
        .
      </p>
    </section>
  )
}
