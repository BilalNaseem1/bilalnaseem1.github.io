import { useEffect, useState } from 'react'

const icons = {
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  moon: <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6-6-6 6 6 6"/>,
  external: <path d="M6 18 18 6M8 6h10v10"/>,
  case: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12a20 20 0 0 0 18 0M12 12v3"/></>,
  terminal: <path d="m5 6 6 6-6 6m8 0h6"/>,
  db: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>,
  flow: <><circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 12h4m0 0V5h6m-6 7v7h6"/></>,
  spark: <><path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/></>,
  chart: <path d="M4 4v16h16M8 15v-3m5 3V8m5 7V5"/>,
  box: <><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16m-9 0v10"/></>,
  book: <><path d="M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 7.8 5.5a2 2 0 0 0 2.4 0L21 7"/></>,
}

function Icon({ name, size = 20 }: { name: keyof typeof icons; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

const experience = [
  { role: 'Data & AI Engineer', company: 'Northstar Analytics', date: '2023 – Present', description: 'Build and operate data pipelines and applied AI systems, from real-time ingestion to production-ready retrieval workflows.' },
  { role: 'Data Engineer', company: 'Meridian Labs', date: '2021 – 2023', description: 'Developed reliable batch pipelines and dimensional models to make product and business data easier to use.' },
]
const tools = ['Python', 'SQL', 'Apache Kafka', 'Apache Spark', 'dbt', 'Airflow', 'PostgreSQL', 'Docker', 'AWS', 'LangChain']
const resumeUrl: string | null = null // Set to the location of your PDF to replace the example.
const contactEmail = 'alex.morgan@example.com' // Replace with your recruiting contact address.
const linkedInProfileUrl = '' // Add your public LinkedIn profile URL here.
const profile = { photo: `${import.meta.env.BASE_URL}sample-portrait.png`, initials: 'BN' }

type Block =
  | { type: 'heading' | 'subheading' | 'paragraph' | 'note'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'figure'; caption: string; src?: string; alt: string }
type Post = { slug: string; title: string; description: string; date: string; time: number; tags: string[]; art: 'pipeline' | 'retrieval'; blocks: Block[] }
const posts: Post[] = [
  {
    slug: 'streaming-with-kafka', title: 'Building a real-time pipeline with Kafka', description: 'From event ingestion to analytics-ready tables, with a closer look at replay and recovery.', date: '2025-05-22', time: 6, tags: ['Project', 'Kafka', 'Data Engineering'], art: 'pipeline',
    blocks: [
      { type: 'paragraph', text: 'A streaming pipeline is easy to demo when everything goes right. I wanted to build one that was just as easy to reason about when consumers fell behind, events arrived late, or a downstream table needed to be rebuilt.' },
      { type: 'heading', text: 'The architecture' },
      { type: 'paragraph', text: 'Producers publish events to Kafka with stable keys and schema versions. A consumer validates those events and writes them to a staging table before transformations publish the data for analytics. The two stages can move independently, which makes failures easier to isolate.' },
      { type: 'figure', alt: 'Data sources flow into a processing layer that feeds models and analytics.', caption: 'Figure 1. Data sources feed a shared processing layer before the results reach downstream consumers.' },
      { type: 'heading', text: 'Designing for replay' },
      { type: 'list', items: ['Use a stable event ID so downstream writes can be safely repeated.', 'Keep event time distinct from processing time so late arrivals are visible.', 'Treat lag and error rates as signals that should reach someone who can act.'] },
      { type: 'note', text: 'The recovery path is part of the pipeline, not a runbook you write after it breaks.' },
    ],
  },
  {
    slug: 'evaluating-rag', title: 'A practical approach to evaluating RAG', description: 'A small retrieval evaluation harness for measuring what actually improves an answer.', date: '2025-04-16', time: 8, tags: ['Project', 'AI Engineering', 'RAG'], art: 'retrieval',
    blocks: [
      { type: 'paragraph', text: 'Changing an embedding model or chunk size can make a retrieval demo feel better without reliably improving it. I built a small evaluation harness to compare those changes on the same set of questions.' },
      { type: 'heading', text: 'Start with a useful question set' },
      { type: 'paragraph', text: 'I grouped questions into direct lookups, questions that need evidence from multiple documents, and questions the collection cannot answer. The last group helps catch a system that answers confidently when it should abstain.' },
      { type: 'figure', alt: 'A shared processing stage connects inputs to model and analytics outputs.', caption: 'Figure 1. A shared evaluation stage makes retrieval and answer quality easier to compare.' },
      { type: 'heading', text: 'Measure retrieval and answers separately' },
      { type: 'list', items: ['Check whether the first few retrieved passages contain the necessary evidence.', 'Review whether an answer stays grounded in the passages it cites.', 'Save experiment settings with each result so comparisons remain reproducible.'] },
    ],
  },
  {
    slug: 'boring-data-models', title: 'In praise of boring data models', description: 'Why clear grain, consistent naming, and a few good tests beat clever abstractions.', date: '2025-03-05', time: 5, tags: ['Data Engineering', 'dbt'], art: 'pipeline',
    blocks: [
      { type: 'paragraph', text: 'My favorite data models are easy to explain on a whiteboard. A reader should be able to tell what one row means, which keys connect to other models, and where to look when a number changes.' },
      { type: 'heading', text: 'Write down the grain first' },
      { type: 'paragraph', text: 'A single sentence such as “one row per order per day” exposes assumptions before they turn into joins. Add a uniqueness test for the columns that define that sentence.' },
      { type: 'subheading', text: 'Choose tests that explain failures' },
      { type: 'paragraph', text: 'A failing test should point to a business rule or a dependency, not just a number out of range. Start with keys, relationships, and the invariants people already depend on.' },
    ],
  },
]

const container = 'mx-auto w-full max-w-[1168px] px-5 sm:px-8 lg:px-10'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg bg-accent-fill px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg border border-line bg-panel px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent'
const eyebrow = 'font-mono text-xs font-medium uppercase tracking-[0.15em] text-accent'
const dateLabel = (date: string) => new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(date))

function PipelineArt({ variant = 'pipeline' }: { variant?: Post['art'] }) {
  const nodes: { x: number; y: number; icon: keyof typeof icons; label: string }[] = [
    { x: 101, y: 95, icon: 'db', label: variant === 'pipeline' ? 'Sources' : 'Documents' },
    { x: 101, y: 215, icon: 'flow', label: variant === 'pipeline' ? 'Streams' : 'Queries' },
    { x: 389, y: 95, icon: 'spark', label: variant === 'pipeline' ? 'AI models' : 'Retrieval' },
    { x: 389, y: 215, icon: 'chart', label: variant === 'pipeline' ? 'Analytics' : 'Evaluation' },
  ]
  return <div className="relative isolate overflow-hidden rounded-2xl border border-art-line bg-art text-art-ink">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,var(--art-glow),transparent_70%),linear-gradient(var(--art-line)_1px,transparent_1px),linear-gradient(90deg,var(--art-line)_1px,transparent_1px)] bg-[size:auto,22px_22px,22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_22%,transparent_92%)]" />
    <svg className="block h-auto w-full" viewBox="0 0 490 320" aria-hidden="true">
      <circle cx="245" cy="151" r="106" fill="none" stroke="currentColor" opacity=".22" strokeDasharray="3 6"/>
      <circle cx="245" cy="151" r="82" fill="none" stroke="currentColor" opacity=".2"/>
      <path d="M126 95h31q12 0 12 12v31q0 12 12 12h25m-80 65h31q12 0 12-12v-36q0-12 12-12h25m78-5h25q12 0 12-12v-31q0-12 12-12h31m-80 60h25q12 0 12 12v36q0 12 12 12h31" fill="none" stroke="currentColor" strokeWidth="1.4" opacity=".75"/>
      <g fill="currentColor"><circle cx="169" cy="120" r="3"/><circle cx="321" cy="187" r="3"/><circle cx="245" cy="45" r="2"/><circle cx="245" cy="257" r="2"/></g>
      {nodes.map(({ x, y, icon, label }) => <g key={label} transform={`translate(${x} ${y})`}>
        <rect x="-25" y="-25" width="50" height="50" rx="12" fill="var(--node)" stroke="var(--node-line)"/>
        <g transform="translate(-10 -10) scale(.8333)" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[icon]}</g>
        <text y="45" textAnchor="middle" fill="currentColor" fontFamily="var(--font-mono)" fontSize="12">{label}</text>
      </g>)}
      <rect x="197" y="103" width="96" height="96" rx="22" fill="none" stroke="var(--node-line)"/>
      <rect x="205" y="111" width="80" height="80" rx="17" fill="var(--art-core)"/>
      <g transform="translate(225 130) scale(1.67)" fill="none" stroke="var(--art-glyph)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">{icons.layers}</g>
      <text x="23" y="35" fill="currentColor" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.2">SYSTEM MAP</text>
      <path d="M456 26h10m-5-5v10M23 290h10m-5-5v10" stroke="currentColor" opacity=".65"/>
      <text x="466" y="294" textAnchor="end" fill="currentColor" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="1.2">{variant === 'pipeline' ? 'FIG. 01' : 'FIG. 02'}</text>
    </svg>
  </div>
}

function downloadResume() {
  if (resumeUrl) {
    const link = document.createElement('a')
    link.href = resumeUrl
    link.download = ''
    link.click()
    return
  }
  const lines = [
    'Bilal Naseem', 'Data & AI Engineer', 'Sample resume - replace with your own information.', '',
    'PROFILE', 'I build data pipelines and practical AI systems.', '', 'EXPERIENCE',
    ...experience.flatMap((job) => [`${job.role} | ${job.company}`, job.date, ...(job.description.match(/.{1,77}(?:\s|$)|\S+?(?:\s|$)/g) ?? [job.description]).map((line) => line.trim()), '']),
    'TOOLS', 'Python, SQL, Kafka, Spark, dbt, Airflow, PostgreSQL, Docker, AWS, LangChain',
  ]
  const escape = (line: string) => line.replace(/[^\x20-\x7E]/g, '-').replace(/[\\()]/g, '\\$&')
  const stream = `BT /F1 12 Tf 17 TL 56 740 Td ${lines.map((line) => `(${escape(line)}) Tj T*`).join('\n')} ET`
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`]
  let pdf = '%PDF-1.4\n'
  const offsets = objects.map((object, index) => {
    const offset = pdf.length
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
    return offset
  })
  const xref = pdf.length
  pdf += `xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n${offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  const url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'bilal-naseem-sample-resume.pdf'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function Tags({ tags }: { tags: string[] }) {
  return <ul aria-label="Topics" className="flex flex-wrap gap-2">{tags.map((tag) => <li key={tag} className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium ${tag === 'Project' ? 'bg-tint text-accent' : 'bg-chip text-muted'}`}>{tag}</li>)}</ul>
}

function PostRow({ post }: { post: Post }) {
  return <article className="grid gap-2 border-b border-line py-5 sm:grid-cols-[116px_1fr] sm:gap-5">
    <time dateTime={post.date} className="pt-1.5 font-mono text-sm text-muted">{dateLabel(post.date)}</time>
    <div>
      <a href={`#/blog/${post.slug}`} className="group flex min-h-11 items-center justify-between gap-4 rounded-sm text-lg font-semibold tracking-[-0.025em] text-ink hover:text-accent">{post.title}<span className="shrink-0 text-accent transition-transform group-hover:translate-x-1"><Icon name="arrow" size={19}/></span></a>
      <p className="mb-3 text-sm leading-6 text-muted">{post.description}</p>
      <Tags tags={post.tags}/>
    </div>
  </article>
}

function Home() {
  const [photoFailed, setPhotoFailed] = useState(false)
  return <>
    <section aria-labelledby="welcome" className="grid items-center gap-10 pb-14 pt-12 sm:pb-[66px] sm:pt-[76px] lg:grid-cols-[1.06fr_1fr] lg:gap-[62px]">
      <div>
        <div className="mb-5 flex items-center gap-4">
          <div className="grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-full border border-art-line bg-tint text-xl font-semibold text-accent ring-1 ring-line ring-offset-2 ring-offset-page">
            {photoFailed ? <span aria-hidden="true">{profile.initials}</span> : <img src={profile.photo} alt="" width={76} height={76} onError={() => setPhotoFailed(true)} className="size-full object-cover"/>}
          </div>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-700 [[data-theme=dark]_&]:text-emerald-300"><span className="size-1.5 shrink-0 rounded-full bg-emerald-500" /> Open to opportunities</div>
          </div>
        </div>
        <h1 id="welcome" className="text-[clamp(2.85rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.074em]">Bilal Naseem<span className="text-accent">.</span></h1>
        <p className="mt-3 text-[clamp(1.35rem,3vw,1.85rem)] font-medium tracking-[-0.035em] text-accent">Data &amp; AI Engineer</p>
        <p className="mt-[18px] max-w-[445px] text-base leading-[1.75] text-muted">I build reliable data pipelines and practical AI systems. I’m drawn to the space where distributed systems, clean data, and thoughtful engineering meet.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button type="button" className={primary} onClick={downloadResume}><Icon name="download" size={17}/>Download résumé</button>
          <a href={`mailto:${contactEmail}`} className={secondary}><Icon name="mail" size={17}/>Email me</a>
          <a href="#/projects" className={secondary}>View projects <Icon name="arrow" size={17}/></a>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <span className="inline-flex items-start gap-2 leading-6 [&>svg]:mt-1 [&>svg]:shrink-0"><Icon name="pin" size={16}/> Open to relocation across the Gulf, wider Middle East, EU, and North America</span>
          <a href={linkedInProfileUrl || 'https://www.linkedin.com/'} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-accent hover:bg-tint hover:underline">
            LinkedIn <Icon name="external" size={15}/><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <PipelineArt/>
    </section>
    <section aria-labelledby="experience" className="grid gap-9 border-t border-line pb-12 pt-10 lg:grid-cols-[1fr_312px] lg:gap-16">
      <div>
        <p className={eyebrow}>01 / Background</p>
        <h2 id="experience" className="mt-2 text-3xl font-semibold tracking-[-0.055em] sm:text-[34px]">Experience</h2>
        <div className="mt-6">
          {experience.map((job, index) => <article key={job.company} className="relative grid grid-cols-[42px_1fr] gap-3.5 pb-6 last:pb-0">
            {index < experience.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-5 top-10 w-px bg-line"/>}
            <div className="relative grid size-[40px] place-items-center rounded-lg border border-art-line bg-tint text-accent"><Icon name="case" size={19}/></div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold tracking-[-0.02em]">{job.role}</h3>
                <span className="font-mono text-sm text-muted">{job.date}</span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-accent">{job.company}</p>
              <p className="mt-2 max-w-[520px] text-sm leading-6 text-muted">{job.description}</p>
            </div>
          </article>)}
        </div>
      </div>
      <aside aria-labelledby="toolbox" className="self-start rounded-xl border border-line bg-panel p-5 sm:p-6 lg:mt-2">
        <div className="flex items-center gap-2.5"><span className="text-accent"><Icon name="terminal" size={19}/></span><h2 id="toolbox" className="text-lg font-semibold tracking-[-0.035em]">Toolbox</h2></div>
        <p className="mb-4 mt-2 text-sm leading-6 text-muted">Technologies I work with regularly.</p>
        <ul className="flex flex-wrap gap-2">{tools.map((tool) => <li key={tool} className="rounded-md border border-line bg-page px-2.5 py-1 font-mono text-xs font-medium text-muted">{tool}</li>)}</ul>
      </aside>
    </section>
    <section aria-labelledby="latest" className="border-t border-line pb-16 pt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className={eyebrow}>02 / Field notes</p><h2 id="latest" className="mt-2 text-3xl font-semibold tracking-[-0.055em] sm:text-[34px]">Latest writing</h2></div>
        <a href="#/blog" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-accent hover:underline">All writing <Icon name="arrow" size={17}/></a>
      </div>
      <div className="mt-2">{posts.slice(0, 2).map((post) => <PostRow post={post} key={post.slug}/>)}</div>
    </section>
  </>
}

function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return <div className="pb-9 pt-12 sm:pt-[72px]">
    <p className={eyebrow}>{label}</p>
    <h1 className="mt-3 text-[clamp(2.75rem,6vw,4.4rem)] font-semibold leading-tight tracking-[-0.068em]">{title}<span className="text-accent">.</span></h1>
    <p className="mt-3 max-w-[550px] text-base leading-7 text-muted">{description}</p>
  </div>
}

function Blog() {
  const [topic, setTopic] = useState('All topics')
  const [search, setSearch] = useState('')
  const topics = ['All topics', ...new Set(posts.flatMap((post) => post.tags))]
  const filtered = posts.filter((post) => (topic === 'All topics' || post.tags.includes(topic)) && [post.title, post.description, ...post.tags].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  return <section className="max-w-[850px] pb-16">
    <PageIntro label="Field notes / Blog" title="Writing" description="Notes on data engineering, distributed systems, and making AI useful in production."/>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
      {topics.map((tag) => <button key={tag} type="button" aria-pressed={topic === tag} onClick={() => setTopic(tag)} className={`min-h-11 rounded-lg border px-3.5 text-sm font-medium transition-colors ${topic === tag ? 'border-accent bg-tint text-accent' : 'border-line bg-panel text-muted hover:text-accent'}`}>{tag}</button>)}
    </div>
    <label className="my-5 flex min-h-11 max-w-[320px] items-center gap-2 rounded-lg border border-line bg-panel px-3 text-muted focus-within:ring-2 focus-within:ring-accent"><Icon name="search" size={17}/><span className="sr-only">Search writing</span><input type="search" placeholder="Search writing…" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 py-2 text-sm text-ink outline-none! placeholder:text-muted"/></label>
    <p role="status" className="border-b border-line pb-3 font-mono text-sm text-muted">{filtered.length} {filtered.length === 1 ? 'article' : 'articles'}</p>
    {filtered.length ? filtered.map((post) => <PostRow key={post.slug} post={post}/>) : <div className="py-8 text-muted"><p>No articles match your filters.</p><button className="mt-3 min-h-11 rounded-sm text-sm font-semibold text-accent hover:underline" onClick={() => { setTopic('All topics'); setSearch('') }}>Clear filters</button></div>}
  </section>
}

function ProjectCard({ post }: { post: Post }) {
  return <article className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-3 gap-y-1 rounded-xl border border-line bg-panel p-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-4">
    <span className="grid size-10 shrink-0 place-items-center self-start rounded-lg border border-art-line bg-tint text-accent"><Icon name={post.art === 'pipeline' ? 'flow' : 'spark'} size={20}/></span>
    <div>
      <h2 className="text-lg font-semibold leading-snug tracking-[-0.035em]">{post.title}</h2>
      <p className="mb-3 mt-1.5 text-sm leading-6 text-muted">{post.description}</p>
      <Tags tags={post.tags.filter((tag) => tag !== 'Project')}/>
    </div>
    <a href={`#/blog/${post.slug}`} aria-label={`Read case study: ${post.title}`} className="col-start-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm font-semibold text-accent hover:underline sm:col-start-3">Read case study <Icon name="external" size={16}/></a>
  </article>
}

function Projects() {
  const [topic, setTopic] = useState('All topics')
  const [search, setSearch] = useState('')
  const projects = posts.filter((post) => post.tags.includes('Project'))
  const topics = ['All topics', ...new Set(projects.flatMap((post) => post.tags.filter((tag) => tag !== 'Project')))]
  const filtered = projects.filter((post) => (topic === 'All topics' || post.tags.includes(topic)) && [post.title, post.description, ...post.tags].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
  return <section className="max-w-[960px] pb-16">
    <PageIntro label="Selected work / Projects" title="Projects" description="Case studies on the data and AI systems I’ve built, with notes on the choices behind them."/>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by topic">
      {topics.map((tag) => <button key={tag} type="button" aria-pressed={topic === tag} onClick={() => setTopic(tag)} className={`min-h-11 rounded-lg border px-3.5 text-sm font-medium transition-colors ${topic === tag ? 'border-accent bg-tint text-accent' : 'border-line bg-panel text-muted hover:text-accent'}`}>{tag}</button>)}
    </div>
    <label className="my-5 flex min-h-11 max-w-[320px] items-center gap-2 rounded-lg border border-line bg-panel px-3 text-muted focus-within:ring-2 focus-within:ring-accent"><Icon name="search" size={17}/><span className="sr-only">Search projects</span><input type="search" placeholder="Search projects…" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 py-2 text-sm text-ink outline-none! placeholder:text-muted"/></label>
    <p role="status" className="mb-4 border-b border-line pb-3 font-mono text-sm text-muted">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
    {filtered.length ? <div className="grid gap-2.5">
      {filtered.map((post) => <ProjectCard key={post.slug} post={post}/>)}
    </div> : <div className="py-8 text-muted"><p>No projects match your filters.</p><button type="button" className="mt-3 min-h-11 rounded-sm text-sm font-semibold text-accent hover:underline" onClick={() => { setTopic('All topics'); setSearch('') }}>Clear filters</button></div>}
  </section>
}

function ArticleImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div role="img" aria-label={alt} className="grid min-h-28 place-items-center rounded-xl border border-line bg-panel px-5 text-center text-sm text-muted">Image unavailable: {alt}</div> : <img src={src} alt={alt} onError={() => setFailed(true)} className="mx-auto max-h-[560px] w-full rounded-lg object-contain"/>
}

function Article({ post }: { post: Post }) {
  return <article className="mx-auto max-w-[720px] pb-20 pt-8 font-notion sm:pt-12">
    <a href="#/blog" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-accent hover:underline"><Icon name="back" size={16}/> All writing</a>
    <header className="mb-8 mt-7 border-b border-line pb-6">
      <h1 className="text-4xl font-bold leading-[1.16] tracking-[-0.038em] sm:text-[46px]">{post.title}</h1>
      <p className="mb-4 mt-4 text-sm text-muted"><time dateTime={post.date}>{dateLabel(post.date)}</time><span aria-hidden="true"> · </span>{post.time} min read</p>
      <Tags tags={post.tags}/>
    </header>
    <div className="space-y-4 text-base leading-[1.7]">
      {post.blocks.map((block, index) => {
        switch (block.type) {
          case 'heading': return <h2 key={index} className="mt-8 text-2xl font-semibold leading-tight tracking-[-0.025em]">{block.text}</h2>
          case 'subheading': return <h3 key={index} className="mt-6 text-xl font-semibold tracking-[-0.02em]">{block.text}</h3>
          case 'paragraph': return <p key={index}>{block.text}</p>
          case 'note': return <aside key={index} className="flex items-start gap-3 rounded-lg bg-tint p-4"><span className="mt-1 shrink-0 text-accent"><Icon name="spark" size={18}/></span><p>{block.text}</p></aside>
          case 'list': return <ul key={index} className="list-disc space-y-1 pl-7">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
          case 'figure': return <figure key={index} className="my-7">{block.src ? <ArticleImage src={block.src} alt={block.alt}/> : <div role="img" aria-label={block.alt}><PipelineArt variant={post.art}/></div>}<figcaption className="mt-2 text-center text-sm leading-6 text-muted">{block.caption}</figcaption></figure>
        }
      })}
    </div>
  </article>
}

const nav = [{ id: 'home', title: 'Home', href: '#/' }, { id: 'projects', title: 'Projects', href: '#/projects' }, { id: 'blog', title: 'Blog', href: '#/blog' }]
const getRoute = () => window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '')

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [dark, setDark] = useState(() => {
    try {
      const theme = localStorage.getItem('portfolio-theme')
      if (theme === 'dark' || theme === 'light') return theme === 'dark'
    } catch { /* Theme still works for this visit. */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    const listener = () => {
      setRoute(getRoute())
      window.scrollTo(0, 0)
      document.getElementById('content')?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', listener)
    return () => window.removeEventListener('hashchange', listener)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  const post = route.startsWith('blog/') ? posts.find(({ slug }) => route === `blog/${slug}`) : undefined
  const page = route === '' ? 'home' : route === 'blog' || post ? 'blog' : route === 'projects' ? 'projects' : 'missing'
  useEffect(() => {
    const title = post?.title ?? (page === 'home' ? 'Data & AI Engineer' : page === 'missing' ? 'Page not found' : page === 'blog' ? 'Writing' : 'Projects')
    document.title = `${title} | Bilal Naseem`
  }, [page, post])

  return <div className="flex min-h-screen flex-col bg-page text-ink">
    <a href="#content" onClick={(event) => { event.preventDefault(); document.getElementById('content')?.focus() }} className="fixed left-4 top-4 z-50 -translate-y-24 rounded-md bg-accent-fill px-4 py-3 text-white focus:translate-y-0">Skip to content</a>
    <header className="border-b border-line">
      <div className={`${container} grid grid-cols-[1fr_auto] items-center gap-x-3 py-2 sm:grid-cols-[1fr_auto_1fr] sm:py-3`}>
        <a href="#/" className="inline-flex min-h-11 w-fit items-center gap-2.5 rounded-sm text-base font-semibold tracking-[-0.04em]" aria-label="Bilal Naseem home"><span className="grid size-8 place-items-center rounded-lg bg-accent-fill text-white"><Icon name="layers" size={18}/></span>Bilal Naseem<span className="-ml-2 text-accent">.</span></a>
        <nav aria-label="Main navigation" className="col-span-2 row-start-2 mx-auto grid w-full max-w-72 grid-cols-3 gap-1 sm:col-span-1 sm:row-start-auto sm:w-72">
          {nav.map((item) => <a href={item.href} key={item.id} aria-current={page === item.id ? 'page' : undefined} className={`inline-flex min-h-11 items-center justify-center rounded-lg px-2 text-sm font-medium transition-colors ${page === item.id ? 'bg-tint text-accent' : 'text-muted hover:bg-panel hover:text-ink'}`}>{item.title}</a>)}
        </nav>
        <button type="button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => {
          try { localStorage.setItem('portfolio-theme', dark ? 'light' : 'dark') } catch { /* Optional preference. */ }
          setDark(!dark)
        }} className="grid size-11 place-items-center justify-self-end rounded-lg border border-line bg-panel text-muted transition-colors hover:border-accent hover:text-accent"><Icon name={dark ? 'sun' : 'moon'} size={19}/></button>
      </div>
    </header>
    <main id="content" tabIndex={-1} className={`${container} flex-1 outline-none`}>
      {page === 'home' ? <Home/> : post ? <Article key={post.slug} post={post}/> : page === 'blog' ? <Blog/> : page === 'projects' ? <Projects/> : <section className="pb-16"><PageIntro label="404" title="Page not found" description="This page may have moved or the link may be incomplete."/><a href="#/" className={secondary}><Icon name="back" size={16}/> Back home</a></section>}
    </main>
    <footer className="border-t border-line">
      <div className={`${container} flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-muted`}>
        <p>© {new Date().getFullYear()} Bilal Naseem · Sample portfolio</p>
        <a href="#/blog" className="inline-flex min-h-11 items-center gap-2 rounded-sm font-medium text-accent hover:underline"><Icon name="book" size={16}/> Read the blog</a>
      </div>
    </footer>
  </div>
}
