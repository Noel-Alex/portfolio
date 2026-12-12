import { useEffect } from 'react'
import { referral } from '../analytics'
import { Go } from './kit'
import { certification, education, experience, leadership, me, skills } from './profile'

/**
 * The one-page résumé, rendered from the same data as the site and printed to
 * public/Noel-Alex-Resume.pdf by `npm run resume`. Opening /resume?ref=acme
 * prints a copy whose portfolio link carries that ref.
 */

type Item = { name: string; tag: string; when: string; points: string[] }

const projects: Item[] = [
  {
    name: 'Stretchy + HALO', tag: 'Evidence-grounded AI platform and embedding research', when: '2025–26',
    points: [
      'Led R&D on a fault-tolerant Python/Rust pipeline spanning document extraction, PostgreSQL orchestration, Qdrant retrieval and provenance-aware processing.',
      'Extracted text from all 862,911 PDFs in a 130 GB archive with zero errors and built 13,993,889 contextual vectors in 22.5 hours on one laptop; the target document ranked in the top ten for 83.9% of 10,522 held-out searches. HALO cut encoder-input tokens 5.1× on 2,536 real Wikipedia edits versus global late chunking.',
    ],
  },
  {
    name: 'moddedMC-rust', tag: 'Modded Minecraft on a Rust server (open source, team project)', when: '2026',
    points: ['Core contributor with about 2,400 of roughly 9,900 commits since November 2026, mainly porting Create, Refined Storage, Quark and Railways from Java to Rust; the team’s server restarts in 1.5 s with 32 mods (vanilla 8.22 s with none) and uses 671 MB exploring (vanilla 1.69 GB).'],
  },
  {
    name: 'Arachne', tag: 'Configurable, high-performance web crawler in Rust', when: '2025–26',
    points: ['Built site, sitemap, list and forensic-capture crawling on NATS JetStream with SQLite and content-addressed storage, headless-Chrome rendering, SSRF-checked redirects and volunteer workers over Tailscale; an October 2026 snapshot counted 383,652 captures.'],
  },
  {
    name: 'PhishGCN', tag: 'Phishing detection and label-quality research', when: '2026',
    points: [
      'Found that in one October 2026 week, 51% of successful captures of reported phishing URLs showed no phishing page; on 1,196 hand-audited captures, raised PR-AUC from 0.614 (trained on verified feed labels only) to 0.724 and cut false alarms on 945 legitimate pages from 67 to 40.',
      'VIT’s IPR cell issued a favourable patentability search report on the capture-and-training method (Nov 2026), ahead of a patent application through VIT.',
    ],
  },
  {
    name: 'PolySafe / Vergil', tag: 'Reliable drug-interaction ML', when: '2026',
    points: ['Led GNN/Chemprop experiments on 63,472 drug pairs and 964 adverse-event classes; designed unseen-drug and scaffold-OOD splits and tested calibration, weak generalization and statistical abstention limits.'],
  },
  {
    name: 'VCAP / Living Review', tag: 'Faculty-gated AI code review', when: '2026',
    points: ['Co-developed versioned feedback, provenance and human-approval workflows; co-authoring research in preparation on code-comment relocation across 7,200 controlled edits and 2,073 real commit pairs.'],
  },
  {
    name: 'HELIX Lite', tag: 'Parallelizing compiler in Rust', when: '2026',
    points: ['Wrote the full pipeline (Pratt parser, SSA, dependence tests, Cranelift JIT) to prove loops safe before parallelizing them: 5.79× saxpy speedup on 8 threads, with unsafe loops refused and explained.'],
  },
  {
    name: 'Sivana', tag: 'Audio recognition and indexed matching', when: '2025–26',
    points: ['Built a fingerprint matching engine and browser-local WASM flow; calibrated to 76.7% gated recall versus 35% legacy recall at zero false accepts on a small degradation benchmark.'],
  },
]

export function Resume() {
  useEffect(() => { document.title = 'Noel Alex Samuel · Résumé' }, [])
  const ref = referral?.ref
  const site = `${me.site}${ref ? `?ref=${encodeURIComponent(`resume-${ref}`)}` : '?ref=resume'}`
  return (
    <div className="resume-page">
      <nav className="resume-tools" aria-label="Résumé">
        <Go to={{ screen: 'home' }}>← Portfolio</Go>
        <a className="btn btn--primary" href={me.resume} download>Download PDF</a>
        <a className="btn" href={me.academicCv} target="_blank" rel="noreferrer">Academic CV (PDF)</a>
      </nav>
      <article className="resume">
        <header>
          <h1>{me.legalName}</h1>
          <p className="r-role">AI / ML engineering · Data science · Data systems</p>
          <p className="r-contact">
            <a href={`mailto:${me.email}`}>{me.email}</a>
            <a href={me.linkedin}>LinkedIn</a>
            <a href={me.github}>github.com/Noel-Alex</a>
            <a href={site}>Portfolio: noel-alex.github.io/portfolio</a>
          </p>
        </header>

        <section>
          <h2>Profile</h2>
          <p>AI engineer and final-year B.Tech CSE (Data Science) student with six months of professional experience building GPU-served document AI. Leads R&amp;D across graph ML, trustworthy evaluation and scalable data pipelines, from experiment design to deployment, performance optimization and mentoring.</p>
        </section>

        <section>
          <h2>Professional experience</h2>
          {experience.map(j => (
            <div key={j.org} className="r-item">
              <h3>{j.title} — {j.org}<span>{j.when}</span></h3>
              <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Selected projects &amp; research</h2>
          {projects.map(p => (
            <div key={p.name} className="r-item">
              <h3>{p.name} — <em>{p.tag}</em><span>{p.when}</span></h3>
              <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          {education.map(e => <p key={e.school} className="r-line"><b>{e.school}</b> {e.detail} · {e.when}{e.note && ` · ${e.note}`}</p>)}
        </section>

        <section>
          <h2>Leadership &amp; achievements</h2>
          {leadership.map(l => <p key={l.title} className="r-line"><b>{l.title} ({l.when})</b> {l.body}</p>)}
        </section>

        <section>
          <h2>Technical skills &amp; certification</h2>
          {skills.map(([k, v]) => <p key={k} className="r-line"><b>{k}</b> {v}</p>)}
          <p className="r-line"><b>Certification</b> {certification}</p>
        </section>
      </article>
    </div>
  )
}
