import { Section } from '../components/Section.jsx'
import { ExternalLink } from '../components/ExternalLink.jsx'
import { career } from '../data/career.js'

const earlyCareerTypes = ['Internship', 'Apprenticeship']

const groups = [
  { title: 'work', jobs: career.filter((job) => !earlyCareerTypes.includes(job.type)) },
  { title: 'internships & apprenticeships', jobs: career.filter((job) => earlyCareerTypes.includes(job.type)) },
]

function Highlights({ items }) {
  if (!items?.length) return null
  return <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
}

function CareerEntry({ job }) {
  return (
    <details className="career-entry">
      <summary>
        <span className="career-period">{job.period}</span>
        <span className="career-name"><span className="company">{job.company}</span><span className="role">{job.role}</span></span>
        <span className="disclosure-icon" aria-hidden="true" />
      </summary>
      <div className="career-detail">
        <p className="career-meta">{job.type} · {job.location}</p>
        {job.positions ? (
          job.positions.map((position) => (
            <div key={position.role} className="career-position">
              <h4>{position.role} <span>· {position.period}</span></h4>
              <Highlights items={position.highlights} />
            </div>
          ))
        ) : (
          <Highlights items={job.highlights} />
        )}
        {job.tags?.length > 0 && <p className="stack-list">{job.tags.join(' · ')}</p>}
        {job.url && <ExternalLink className="text-link" href={job.url}>company website <span aria-hidden="true">↗</span></ExternalLink>}
      </div>
    </details>
  )
}

export function Career() {
  return (
    <Section id="career" title="Where I’ve been" aside={<span className="section-note">a little more context</span>}>
      {groups.map(({ title, jobs }) => (
        <div key={title} className="career-group">
          <h3 className="career-group-title">{title}</h3>
          <ul className="career-list">
            {jobs.map((job) => <li key={`${job.company}-${job.role}`}><CareerEntry job={job} /></li>)}
          </ul>
        </div>
      ))}
    </Section>
  )
}
