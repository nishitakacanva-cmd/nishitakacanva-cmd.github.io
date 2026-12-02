import { useEffect, useRef, useState, type ReactNode } from 'react';
import sections from './data/sections.json';
import editorialDetails from './data/editorial-details.json';
import sourceLibrary from './data/sources.json';
import BrandReferences from './components/BrandReferences';
import ActDivider from './components/ActDivider';
import DesignSystemGallery from './components/DesignSystemGallery';
import ScreenComposition from './components/ScreenComposition';
import TypeComposition from './components/TypeComposition';
import SourceImage from './components/SourceImage';
import OpeningHero from './components/OpeningHero';
import EvidenceSpread from './components/EvidenceSpread';
import FeatureCrops from './components/FeatureCrops';
import PatternSpecimens from './components/PatternSpecimens';
import DesignEvolution from './components/DesignEvolution';
import EditorialVisuals, {RiskSummary,ClosingMosaic} from './components/EditorialVisuals';
import CaseStudyEvidence from './components/CaseStudyEvidence';
import {ColourSystem} from './components/ProductSystem';
import imagePreviews from './data/image-previews.json';
import imageDimensions from './data/image-dimensions.json';
import InformationGraphic from './components/InformationGraphic';
import { resolveFrame, sectionFrames, roleFrames } from './data/assets';

type SectionData = typeof sections[number];
type EditorialDetail = { label: string; items: { heading: string; body: string }[]; kind?: string; note?: string };
const details = editorialDetails as Record<string, EditorialDetail>;
const acts = [
  { name: 'The world behind the jewel', short: 'The house', range: '01—07', start: 1, intro: 'Before the interface, the people and the promise.' },
  { name: 'Looking beneath the surface', short: 'The research', range: '08—20', start: 8, intro: 'From the visible storefront to the invisible work.' },
  { name: 'Finding the thread', short: 'The strategy', range: '21—28', start: 21, intro: 'A connected response to a fragmented experience.' },
  { name: 'Setting the structure', short: 'The system', range: '29—34', start: 29, intro: 'Shared records. Distinct responsibilities.' },
  { name: 'Crafting clarity', short: 'The craft', range: '35—40', start: 35, intro: 'Giving operational complexity a considered form.' },
  { name: 'Bringing the house together', short: 'The experience', range: '41—60', start: 41, intro: 'The designed experience, examined one decision at a time.' }
];
const pilots = [1, 4, 8, 18, 45];
const pad = (id: number) => String(id).padStart(2, '0');
const anchor = (id: number) => `section-${pad(id)}`;
type LightboxData = { url: string; title: string; source: string };

function Arrow({ direction = 'right' }: { direction?: 'right' | 'down' | 'up' }) {
  return <svg className={`arrow arrow-${direction}`} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg>;
}
function Facet({ className = '' }: { className?: string }) {
  return <svg className={`facet ${className}`} viewBox="0 0 400 440" fill="none" aria-hidden="true"><path d="M114 24h172l86 110v172l-86 110H114L28 306V134zM114 24l28 110h116l28-110M28 134h114L114 306 28 306m344-172H258l28 172h86M114 416V306h172v110M142 134 114 306l86 110 86-110-28-172L200 24zM28 134 200 24l172 110M28 306l172 110 172-110"/></svg>;
}
function PillarGlyph({ index }: { index: number }) {
  return <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">{index === 0 ? <><path d="M50 85V35M50 65C20 65 13 42 20 18c25 2 37 18 30 47ZM50 51c0-24 18-35 33-35 4 23-6 42-33 42"/></> : index === 1 ? <><path d="M20 85V45a30 30 0 0 1 60 0v40M34 85V45a16 16 0 0 1 32 0v40M10 85h80"/></> : index === 2 ? <path d="M50 80 18 49C-8 20 30 0 50 29 70 0 108 20 82 49Z"/> : <><path d="m50 13 31 17v31L50 83 19 61V30zM50 13v70M19 30l31 18 31-18M19 61l31-13 31 13"/></>}</svg>;
}
function MissingAsset({ id, title, className = '', compact = false }: { id: string; title: string; className?: string; compact?: boolean }) {
  return <div className={`asset-slot ${className} ${compact ? 'compact' : ''}`} role="group" aria-label={`${title}, asset pending`}>
    <div className="asset-slot-art"><Facet/></div><div className="asset-slot-label"><span className="small-label">Asset awaiting clearance</span><strong>{title}</strong><small>{id}</small></div>
  </div>;
}
function Frame({ node, title, onOpen, className = '', eager = false }: { node: string; title: string; onOpen: (d: LightboxData) => void; className?: string; eager?: boolean }) {
  const frame = resolveFrame(node);
  const preview=(imagePreviews as Record<string,{preview:string;width:number;height:number}>)[frame.url];
  const dimensions=(imageDimensions as Record<string,number[]>)[frame.url] || [1512,982];
  if (!frame.url) return null;
  return <figure className={`frame ${className}`}><a className="frame-link" href={frame.url} onClick={e => {e.preventDefault(); onOpen({ url: frame.url, title, source: frame.source });}} aria-label={`Enlarge ${title}`}><img src={preview?.preview || frame.url} alt={title + '. Original product interface, designed state.'} loading={eager ? 'eager' : 'lazy'} decoding="async" width={dimensions[0]} height={dimensions[1]}/><span className="enlarge">Inspect original <span aria-hidden="true">↗</span></span></a><figcaption><span className={`evidence-dot ${frame.native ? 'native' : ''}`}/>{frame.source}</figcaption></figure>;
}
function SourceCaption({ section }: { section: SectionData }) {
  const figmaSource = section.source.match(/Figma[^;]*/)?.[0];
  return <div className="source-caption"><span>Evidence {pad(section.id)}</span><a href={`#source-record-${pad(section.id)}`}>{section.id<8?'Brand & business research':section.id<21?'Research & synthesis':section.id<35?'Strategy & system references':section.id<41?'Original design explorations':'Figma & service design references'}</a>{figmaSource && <span className="source-status">Design evidence</span>}</div>;
}
function EditorialDetails({ section, className = '', limit, offset=0 }: { section: SectionData; className?: string; limit?:number; offset?:number }) {
  const d = details[String(section.id)];
  if (!d) return null;
  return <div className={`editorial-details detail-kind-${d.kind || "facts"} ${className}`}><div className="detail-ledger">{d.items.slice(offset,limit?offset+limit:undefined).map((item, i) => <div className="detail-item" key={item.heading}><span className="detail-index">{pad(i + 1)}</span><div><h3>{item.heading}</h3><p>{item.body}</p></div></div>)}</div></div>;
}
function SectionHeading({ section, children }: { section: SectionData; children?: ReactNode }) {
  return <div className="section-heading editorial-heading"><div className="section-index"><span>{pad(section.id)}</span><span>{acts[section.act - 1].short}</span></div><div className="heading-content"><h2 id={`heading-${pad(section.id)}`}>{section.title}</h2><p className="lede">{section.copy}</p>{children}</div></div>;
}
function Section({ section, className = '', children }: { section: SectionData; className?: string; children: ReactNode }) {
  return <section id={anchor(section.id)} data-section={section.id} data-pilot={pilots.includes(section.id) ? 'true' : 'false'} className={`editorial-section ${className}`} aria-labelledby={`heading-${pad(section.id)}`}><div className="section-inner">{children}</div><SourceCaption section={section}/></section>;
}
function Hero({ section, onOpen }: { section: SectionData; onOpen: (d: LightboxData) => void }) {
  return <OpeningHero copy={section.copy} onOpen={onOpen}/>;
}
function Brand({ section }: { section: SectionData }) {
  return <Section section={section} className="brand-section visual-brand"><SectionHeading section={section}/>
    <div className="brand-editorial"><figure className="brand-artwork"><img src="/assets/brand/pitch/campaign-high-jewellery.jpg" alt="Farah Khan high jewellery campaign imagery from the supplied pitch" width="1000" height="1400" loading="lazy"/><figcaption>Farah Khan World / Supplied pitch imagery</figcaption></figure><div className="brand-manifesto"><span className="small-label">The house’s design philosophy</span><div className="brand-pillars">{["Nature","Architecture","Love","Ethics"].map(word=><span key={word}>{word}.</span>)}</div><div className="brand-body">The natural world. The geometry of palaces. Personal stories. Principles behind the making.</div><figure className="brand-founder"><SourceImage src="/assets/brand/pitch/farah-portrait.png" alt="Farah Khan Ali, from the supplied presentation"/><figcaption>Farah Khan Ali<br/>Founder & Creative Director</figcaption></figure><a className="text-link" href="https://farahkhanworld.com/pages/aayat" target="_blank" rel="noreferrer">Discover Aayat <Arrow/></a></div></div>
    <div className="history-line">{[['2004','Brand launched'],['2008','Company incorporated'],['2013','Manufacturing unit established'],['2026','Fort flagship opened']].map(([year,label])=><div key={year}><span>{year}</span><p>{label}</p></div>)}</div>
  </Section>;
}
function Research({ section }: { section: SectionData }) {
  return <Section section={section} className="research-section visual-research"><SectionHeading section={section}/><div className="research-spread"><div className="research-spine">{[['22 Sep 2026','Looking outside','Secondary research established the context.'],['24 Sep 2026','Asking inside','The stakeholder discussion brought everyday operations into focus.'],['12 Oct 2026','Making the structure','Roles, records and workflows translated the findings into a system.'],['EA2 submission','Giving it form','Interface explorations and a shared component language.']].map(([date,title,body],i)=><div className="research-step" key={date}><span className="thread-dot">{i+1}</span><div><time>{date}</time><h3>{title}</h3><p>{body}</p></div></div>)}</div><div className="research-artifact-stack"><figure><SourceImage src="/assets/research/ea2-p07-stakeholder-map-01.png" alt="Original stakeholder mapping artifact from the EA2 submission."/><figcaption>Stakeholder mapping / EA2</figcaption></figure><figure><SourceImage src="/assets/research/ea2-p10-workflow-01.png" alt="Original workflow artifact from the EA2 submission."/><figcaption>Tracing the work / EA2</figcaption></figure></div></div></Section>;
}
function Metrics({ section }: { section: SectionData }) {
  return <Section section={section} className="metric-section"><SectionHeading section={section}/><div className="metric-photo-spread"><figure><SourceImage src="/assets/brand/pitch/campaign-statement.png" alt="Farah Khan World campaign portrait from the supplied pitch"/><figcaption>Farah Khan World / Campaign</figcaption></figure><div className="metric-grid">{[['24–48','hours','Reported pricing response'],['~30%','repeat business','Stakeholder report'],['3–4','iterations','Typical design revisions'],['5','enquiry channels','Instagram, website, WhatsApp, phone and store']].map(([n,u,l]) => <div className="metric" key={n}><span>{n}</span><h3>{u}</h3><p>{l}</p></div>)}</div></div><div className="metric-foot"><p><strong>~3 weeks</strong> reported for Atelier.<br/><strong>~1–1.5 months</strong> for bespoke.</p><p>Vendor rates reportedly reviewed every <strong>3–4 months.</strong></p><p>Client context and timely information support the personal relationship.</p></div></Section>;
}

const blueprintRows = [
  ['Customer', 'Shares a wish', 'Responds to options', 'Considers a quote', 'Waits for the piece', 'Receives and returns'],
  ['Sales / frontstage', 'Records enquiry', 'Relays feedback', 'Requests and shares price', 'Chases a status update', 'Communicates commitment'],
  ['Design', 'Interprets brief', 'Revises design', 'Confirms specification', 'Answers changes', 'Preserves approved version'],
  ['Costing / sourcing', 'Needs complete inputs', 'Checks stone requirements', 'Reviews material costs', 'Tracks availability', 'Provides certificates'],
  ['Production / QC', 'Receives specification', 'Needs accepted design', 'Plans the work', 'Updates head-office sheet', 'Checks finished piece'],
  ['Tools / handoff', 'Messages and records', 'References and versions', 'ERP / manual request', 'Sheets / calls', 'Sales / logistics']
];
function Blueprint({ section }: { section: SectionData }) {
  const [active,setActive] = useState(0);
  const stages = ['Enquiry capture','Design feedback','Quote request','Stone / work update','Delivery commitment'];
  return <Section section={section} className="blueprint-section"><SectionHeading section={section}/><div className="diagram-toolbar"><span className="diagram-caption">Reconstructed as-is blueprint · interview synthesis</span><span>Explore a handoff</span></div><div className="stage-controls">{stages.map((s,i) => <button key={s} aria-pressed={active===i} onClick={()=>setActive(i)}><span>{pad(i+1)}</span>{s}</button>)}</div><div className="table-scroll" tabIndex={0} role="region" aria-label="Service blueprint. Scroll horizontally for all five stages."><table className={`blueprint active-column-${active}`}><caption className="sr-only">Reconstructed workflow from interview notes. Exact stage sequence and ownership require operational validation.</caption><thead><tr><th scope="col">People & systems</th>{stages.map((s,i)=><th scope="col" className={active===i?'active':''} key={s}>{s}</th>)}</tr></thead><tbody>{blueprintRows.map((row,r)=><tr key={row[0]} className={r===1?'frontstage-divider':''}><th scope="row">{row[0]}</th>{row.slice(1).map((cell,i)=><td key={i} className={active===i?'active':''}>{cell}{r===5&&<span className="handoff-marker">Manual connection</span>}</td>)}</tr>)}</tbody></table></div><div className="blueprint-mobile">{stages.map((stage,i)=><details key={stage} open={active===i}><summary><span>{pad(i+1)}</span>{stage}</summary><dl>{blueprintRows.map(row=><div key={row[0]}><dt>{row[0]}</dt><dd>{row[i+1]}</dd></div>)}</dl></details>)}</div><div className="blueprint-takeaway"><span className="large-index">{pad(active+1)}</span><div><h3>{stages[active]}</h3><p>{['A useful enquiry needs a brief, an owner and a destination. The point of transfer creates coordination work.','Feedback must reach the designer while the accepted version remains clear to everyone else.','Older catalogue pieces may need current material costs before sales can respond.','A material or production change matters because it can alter a commitment already discussed with the client.','The client experiences one relationship; the supporting information comes from several teams.'][active]}</p></div><span className="caption">Interpretation of documented dependencies.<br/>No measured handoff time claimed.</span></div><EditorialDetails section={section} className="compact-details"/></Section>;
}
function Risk({ section, onOpen }: { section: SectionData; onOpen: (d: LightboxData)=>void }) {
  const [active,setActive]=useState(0);
  const notes=[['The promise','A visible commitment helps sales understand the consequence of a missing stone or approval.'],['The dependency','The affected piece, reason and responsible team need to be understandable together.'],['The human response','A next action supports judgement. The salesperson still decides how to speak to the client.']];
  const frame=resolveFrame('652:16357');
  return <Section section={section} className="risk-section dark-section"><SectionHeading section={section}/><RiskSummary/><div className="risk-layout"><div className="risk-screen"><Frame node="652:16357" title="Risk Radar designed screen" onOpen={onOpen}/></div><div className="risk-explanation"><span className="small-label">Feature anatomy / designed state</span><div className="anatomy-controls">{notes.map(([title,body],i)=><button key={title} aria-pressed={active===i} onClick={()=>setActive(i)}><span className="annotation-number">{i+1}</span><span><strong>{title}</strong><span>{body}</span></span></button>)}</div>{frame.url&&<a href={frame.url} className="real-crop" onClick={e=>{e.preventDefault();onOpen({url:frame.url,title:'Risk Radar original frame',source:frame.source});}} aria-label="Inspect original Risk Radar details"><div style={{backgroundImage:`url('${frame.url}')`,backgroundPosition:active===0?'32% 30%':active===1?'55% 30%':'89% 30%'}}/><span>Magnified detail from the same original screen</span></a>}</div></div><div className="dependency-thread">{['Stone / approval','Linked piece','Delivery commitment','Responsible person'].map((l,i)=><div key={l}><span>{pad(i+1)}</span><h3>{l}</h3></div>)}</div></Section>;
}
function Roles({ section, onOpen }: { section: SectionData; onOpen: (d: LightboxData)=>void }) {
  const [department,setDepartment]=useState('Sales');
  const departments=['Sales','Design','Sourcing','Production','Marketing','Costing','Founder'];
  return <Section section={section} className="role-section"><SectionHeading section={section}/><div className="role-scope"><div><span>2</span><p>Detailed Sales flows</p><small>Riya Shah / Sales Employee<br/>Ananya Mehta / Sales Manager</small></div><div><span>10</span><p>Other role overviews</p><small>The first shared-layout explorations</small></div></div><div className="role-studies-label">Explore the Stage 1 role studies</div><div className="role-selector" role="group" aria-label="Choose a department">{departments.map(d=><button key={d} aria-pressed={department===d} onClick={()=>setDepartment(d)}>{d}</button>)}</div><div className="role-gallery">{roleFrames.filter(r=>r[0]===department).map(([d,role,node])=><div key={node}><div className="role-gallery-heading"><h3>{d} / {role}</h3><span>{role==='Employee'?'Own work & next actions':role==='Manager'?'Queues, decisions & exceptions':'A different level of context'}</span></div><Frame node={node} title={`${d} ${role} overview`} onOpen={onOpen}/></div>)}</div><details className="evidence-disclosure"><summary>All twelve designed perspectives <span>+</span></summary><div className="all-roles">{roleFrames.map(([d,r,n])=><a key={n} href={`https://www.figma.com/design/wUK9COP8mvX7OG7Gph87oX/FARAH-KHAH-ALI-X-ISDI?node-id=${n.replace(':','-')}`} target="_blank" rel="noreferrer">{d} / {r}<small>{n}</small></a>)}</div></details><EditorialDetails section={section}/></Section>;
}
function ConnectedDiagram({ section }: { section: SectionData }) {
  const d=details[String(section.id)];
  const items=d?.items.slice(0,6) || [];
  return <figure className="connected-diagram"><svg viewBox="0 0 1000 430" role="img" aria-labelledby={`diagram-title-${section.id}`}><title id={`diagram-title-${section.id}`}>Conceptual relationships for {section.title}; full text follows.</title><g className="diagram-lines">{items.map((_,i)=>{const x=100+i*(800/Math.max(items.length-1,1));return <path key={i} d={`M500 150C500 260 ${x} 190 ${x} 280`}/>;})}</g><path className="diagram-gem" d="m500 25 70 55v70l-70 55-70-55V80z"/><path className="diagram-gem-inner" d="m500 25-25 55 25 125 25-125ZM430 80h140"/><text className="diagram-core" x="500" y="115" textAnchor="middle">Shared context</text>{items.map((item,i)=>{const x=100+i*(800/Math.max(items.length-1,1));return <g key={i}><circle className="diagram-node" cx={x} cy="280" r="5"/><text x={x} y="317" textAnchor="middle" className="diagram-label">{item.heading.length>24?item.heading.slice(0,22)+'…':item.heading}</text><text x={x} y="342" textAnchor="middle" className="diagram-number">{pad(i+1)}</text></g>;})}</svg><figcaption>Editorial reconstruction of the proposed relationships; not an implemented architecture.</figcaption></figure>;
}
function Traceability({ section }: { section: SectionData }) {
  const rows=[['Fragmented client history','Retain relationship context','Shared client profile',47],['Manual follow-ups','Make responsibility explicit','Owner, next action & tasks',44],['Pricing delay','Give costing complete inputs','Structured quote request',50],['3–4 design iterations','Keep the accepted version clear','Design and approval history',51],['Separate WIP updates','Keep a piece’s history together','Linked piece record',54],['Uncertain stone availability','Expose affected commitments','Sourcing & Risk Radar',45],['Manual reporting consolidation','Support relevant decisions','Manager & founder views',57]] as const;
  return <Section section={section} className="trace-section"><SectionHeading section={section}/><div className="table-scroll" role="region" aria-label="Research-to-feature traceability" tabIndex={0}><table className="evidence-table"><caption>Research → need → proposed response → feature examination</caption><thead><tr><th scope="col">Reported friction</th><th scope="col">Human need</th><th scope="col">Design response</th><th scope="col">Explore</th></tr></thead><tbody>{rows.map(([friction,need,response,id])=><tr key={id}><th scope="row">{friction}</th><td>{need}</td><td>{response}</td><td><a href={`#${anchor(id)}`}>{pad(id)} <Arrow/></a></td></tr>)}</tbody></table></div><EditorialDetails section={section}/></Section>;
}
function Commission({ section, onOpen }: { section: SectionData; onOpen: (d: LightboxData)=>void }) {
  const [step,setStep]=useState(0);
  const story=[['Remember','Retrieve the relationship','652:15081','Client 360 brings preferences, history and active work into view.'],['Capture','Give the enquiry an owner','265:12192','The requirement is recorded with a next action.'],['Develop','Keep the quote traceable','776:30910','Quote versions and decision states preserve the response.'],['Coordinate','Keep the piece in view','788:29446','Stage, owner, blocker and commitment appear together.'],['Protect','Understand the commitment','652:16357','Risk Radar draws attention to the piece and the date that need a human response.']];
  return <Section section={section} className="commission-section"><SectionHeading section={section}/><div className="commission-layout"><div className="commission-steps">{story.map(([role,title,,body],i)=><button aria-pressed={step===i} key={i} onClick={()=>setStep(i)}><span className="thread-dot">{i+1}</span><span><small>{role}</small><strong>{title}</strong><span>{body}</span></span></button>)}</div><div className="commission-stage"><span className="diagram-caption">A Sales walkthrough / Designed states</span><Frame node={story[step][2]} title={`${story[step][0]} / ${story[step][1]}`} onOpen={onOpen}/><div className="stepper"><button onClick={()=>setStep(Math.max(0,step-1))} disabled={step===0}>Previous</button><span>{step+1} / {story.length}</span><button onClick={()=>setStep(Math.min(story.length-1,step+1))} disabled={step===story.length-1}>Next</button></div><p className="evidence-note">These screens explain the intended handoffs. They do not prove that the same record updates or persists across roles.</p></div></div></Section>;
}
function Evaluation({ section }: { section: SectionData }) {
  return <Section section={section} className="evaluation-section"><SectionHeading section={section}/><div className="table-scroll" tabIndex={0} role="region" aria-label="Proposed evaluation matrix"><table className="evidence-table"><caption>Proposed evaluation plan</caption><thead><tr><th scope="col">Question</th><th scope="col">Measure</th><th scope="col">Evidence today</th></tr></thead><tbody>{[['Can pricing respond with less coordination?','Quote turnaround and missing inputs','Reported response: 24–48 hours'],['Can sales retrieve context confidently?','Time to find client history and piece status','Task testing proposed'],['Does responsibility stay clear?','Ownership, follow-up and task completion','Role-specific validation proposed'],['Are exceptions understood in time?','Risk acknowledgement and next action','Define risk rules and escalation with the team'],['Does the system become dependable?','Duplicate entry, accuracy and sustained adoption','Controlled pilot proposed']].map(row=><tr key={row[0]}>{row.map((cell,i)=>i===0?<th key={i} scope="row">{cell}</th>:<td key={i}>{cell}</td>)}</tr>)}</tbody></table></div><EditorialDetails section={section}/></Section>;
}
function GenericSection({ section, onOpen }: { section: SectionData; onOpen: (d: LightboxData)=>void }) {
  const frames=sectionFrames[section.id];
  const hasArtifact=[11,15,33].includes(section.id);
  const diagram=[2,6,21,26,27,29,30,52].includes(section.id);
  const dark=[17,22,27,41,54].includes(section.id);
  const visibleFacts=[10,11,14,15,23,25,46,49,51,52,53,55,56,57].includes(section.id);
  return <Section section={section} className={(dark?'dark-section ':'')+'visual-first-section layout-'+section.layout}>
    <SectionHeading section={section}/>
    {hasArtifact&&<EvidenceSpread section={section.id}/>}<EditorialVisuals section={section.id} onOpen={onOpen}/><CaseStudyEvidence section={section.id}/>{section.id===35&&<DesignEvolution onOpen={onOpen}/>}
    {[7,17].includes(section.id)&&<BrandReferences section={section.id}/>}
    {section.id===38&&<TypeComposition onOpen={onOpen}/>}
    {section.id===39&&<DesignSystemGallery onOpen={onOpen}/>}
    {section.id===41&&<ScreenComposition onOpen={onOpen}/>}
    {!hasArtifact&&diagram&&<InformationGraphic id={section.id}/>}
    {frames&&!hasArtifact&&![31,35,36,38,39,41].includes(section.id)&&<div className={'frame-gallery '+(frames.length===1?'single-frame':'')}>{frames.map(([node,title])=><Frame key={node} node={node} title={title} onOpen={onOpen}/>)}</div>}
    <FeatureCrops section={section.id} onOpen={onOpen}/>
    {section.id===2&&<div className="finished-piece-spread"><img src="/assets/brand/royal-bloom.png" width="900" height="900" alt="The completed A Royal Bloom necklace, Farah Khan World" loading="lazy"/><div><span>A Royal Bloom / Farah Khan World</span><p>One promise.<br/>Many hands.</p></div></div>}
    {section.id===36&&<div className="colour-change-statement"><span>Founder feedback</span><p>From the weight of maroon<br/>to the warmth of orange.</p><div><i style={{background:"#571c36"}}/><b>→</b><i style={{background:"#D8965D"}}/></div><small>Selected frame colour / #D8965D</small></div>}{section.id===37&&<><ColourSystem onOpen={onOpen}/><PatternSpecimens/></>}
    <>{visibleFacts&&<EditorialDetails section={section} limit={2} className="key-decisions"/>}</><details className="editorial-expansion"><summary>{section.act<3?'Read the evidence':section.act<5?'Explore the decisions':'Inside the design'}<span>+</span></summary><EditorialDetails section={section} offset={visibleFacts?2:0}/></details>
  </Section>;
}
function Closing({ section }: { section: SectionData }) {
  return <Section section={section} className="closing-section dark-section"><div className="closing-copy"><span className="section-index">60 / Reflection</span><h2 id="heading-60">{section.title}</h2><p className="lede">{section.copy}</p><div className="closing-line"><span>Farah Khan World × ISDI</span><a href="#section-01" className="text-link">Back to the beginning <Arrow direction="up"/></a></div></div><ClosingMosaic/><EditorialDetails section={section} className="compact-details"/></Section>;
}
function Appendix() {
  return <aside id="sources" className="appendix visual-archive"><div className="appendix-heading"><span className="small-label">The evidence behind the thread</span><h2>Sources & credits.</h2><p>Research, original design artifacts and the references behind this publication.</p></div><div className="source-library"><div><h3>The original work</h3><a href="https://www.figma.com/design/wUK9COP8mvX7OG7Gph87oX/FARAH-KHAH-ALI-X-ISDI?node-id=0-1" target="_blank" rel="noreferrer">Figma design file ↗</a><a href="https://www.figma.com/board/OH5I5Hhxl7oJ6NvwD01SFj/UI-Strategy_Farah-Khan?node-id=0-1" target="_blank" rel="noreferrer">FigJam strategy board ↗</a><p>EA2 · UI Strategy for Digital Products · ISDI, 2026<br/>Stakeholder discussion · 24 September 2026</p></div><div><h3>The world of the brand</h3><a href="https://farahkhanworld.com/pages/rare-by-design" target="_blank" rel="noreferrer">A Royal Bloom / Farah Khan World ↗</a><a href="https://farahkhanworld.com/pages/aayat" target="_blank" rel="noreferrer">Aayat / Farah Khan World ↗</a><p>Brand photography and Aayat artwork: Farah Khan World.<br/>Publication: Instrument Serif and Montserrat.<br/>Product: Source Serif 4 and Poppins.</p></div></div><div className="team-credits"><h3>The team behind the work.</h3><dl>{[['Strategy','Nishita Bajaj'],['Design architecture','Sanskruti Vispute'],['Design research','Hetvi Mehta'],['Communication','Arushi Dekate'],['Business research','Anagha Shetty'],['Business research','Fiza Ali']].map(([role,name])=><div key={name}><dt>{role}</dt><dd>{name}</dd></div>)}</dl></div><details className="archive-group"><summary>Research-to-design references <span>01</span></summary><div className="source-records">{sections.map(s=><div id={"source-record-"+pad(s.id)} key={s.id}><span>{pad(s.id)}</span><div><h3><a href={"#"+anchor(s.id)}>{s.title}</a></h3><p>{s.source.replace(/;?\s*demo\.txt\.?/g,'')}</p></div></div>)}</div></details><details className="archive-group"><summary>Bibliography <span>02</span></summary><div className="bibliography">{sourceLibrary.map(source=><div key={source.id}><h3>{source.url?<a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>:source.title}</h3></div>)}</div></details><footer className="site-footer"><span>Atelier OS / The Emerald Thread</span><span>Farah Khan World × ISDI / 2026</span><a href="?view=pilots#section-01">Five compositions</a><a href="#section-01">Back to the beginning</a></footer></aside>;
}
function Lightbox({ data, onClose }: { data: LightboxData|null; onClose: ()=>void }) {
  const ref=useRef<HTMLDialogElement>(null);
  const restoreFocus=useRef<HTMLElement|null>(null);
  useEffect(()=>{if(data){restoreFocus.current=document.activeElement as HTMLElement;ref.current?.showModal();ref.current?.querySelector('button')?.focus();document.body.style.overflow='hidden';}else{ref.current?.close();document.body.style.overflow='';restoreFocus.current?.focus();}return()=>{document.body.style.overflow='';};},[data]);
  return <dialog ref={ref} className="lightbox" onCancel={onClose} onClose={onClose} aria-labelledby="lightbox-title" onKeyDown={e=>{if(e.key==='Tab'){const list=Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button,a[href],[tabindex="0"]'));const first=list[0],last=list[list.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>{data&&<><header><div><h2 id="lightbox-title">{data.title}</h2><p>{data.source}</p></div><button autoFocus onClick={onClose} aria-label="Close image detail">Close <span aria-hidden="true">×</span></button></header><div className="lightbox-scroll" tabIndex={0} role="region" aria-label="Original image detail"><img src={data.url} alt={data.title+'. Original source image.'}/></div><footer>Atelier OS / Original source artifact</footer></>}</dialog>;
}
export default function App() {
  const [lightbox,setLightbox]=useState<LightboxData|null>(null);
  const [current,setCurrent]=useState(1);
  useEffect(()=>{
    const params=new URLSearchParams(location.search); document.body.dataset.view=params.get('view')==='pilots'?'pilots':'full';
    const openForPrint=()=>document.querySelectorAll<HTMLDetailsElement>('details.editorial-expansion:not([open])').forEach(item=>{item.dataset.printOpened='true';item.open=true;});
    const restoreAfterPrint=()=>document.querySelectorAll<HTMLDetailsElement>('details[data-print-opened]').forEach(item=>{item.open=false;delete item.dataset.printOpened;});
    addEventListener('beforeprint',openForPrint);addEventListener('afterprint',restoreAfterPrint);
    const revealSource=()=>{if(location.hash.startsWith('#source-record-')){const target=document.getElementById(location.hash.slice(1));const group=target?.closest('details');if(group){group.open=true;requestAnimationFrame(()=>target?.scrollIntoView({block:'center',behavior:'instant'}));}}};
    addEventListener('hashchange',revealSource);revealSource();
    const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting);if(visible.length){setCurrent(Number((visible[0].target as HTMLElement).dataset.section)||1);}}, {rootMargin:'-15% 0px -60% 0px'});
    document.querySelectorAll('[data-section]').forEach(el=>observer.observe(el));
    const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--reading-progress',`${max>0?scrollY/max*100:0}%`);};
    addEventListener('scroll',update,{passive:true});update();
    return()=>{observer.disconnect();removeEventListener('scroll',update);removeEventListener('hashchange',revealSource);removeEventListener('beforeprint',openForPrint);removeEventListener('afterprint',restoreAfterPrint);};
  },[]);
  const open=(data:LightboxData)=>setLightbox(data);
  return <><a className="skip-link" href="#main">Skip to case study</a><header className="masthead"><a className="wordmark" href="#section-01">Atelier OS<span>The Emerald Thread</span></a><nav aria-label="Publication navigation"><a href="#section-08">Research</a><a href="#section-41">The experience</a><a href="#sources">Sources</a><details className="contents"><summary>Contents <span className="menu-icon" aria-hidden="true"><i/><i/></span></summary><div className="contents-panel"><div className="contents-intro"><span>Six acts. One connected story.</span><a href="?view=full#section-01">Read the complete publication</a></div>{acts.map((act,i)=><div className="contents-act" key={act.name}><h3>{pad(i+1)} / {act.name}</h3><ol>{sections.filter(s=>s.act===i+1).map(s=><li key={s.id}><a href={`#${anchor(s.id)}`} onClick={e=>e.currentTarget.closest('details')?.removeAttribute('open')}><span>{pad(s.id)}</span>{s.title}</a></li>)}</ol></div>)}</div></details></nav><div className="reading-progress"/></header><main id="main">{sections.map(s=><div key={s.id} className="narrative-unit">{s.id!==1&&acts.some(a=>a.start===s.id)&&<ActDivider act={s.act} name={acts[s.act-1].name} intro={acts[s.act-1].intro} range={acts[s.act-1].range}/>}{s.id===1?<Hero section={s} onOpen={open}/>:s.id===4?<Brand section={s}/>:s.id===8?<Research section={s}/>:s.id===12?<Metrics section={s}/>:s.id===18?<Blueprint section={s}/>:s.id===24?<Traceability section={s}/>:s.id===42?<Roles section={s} onOpen={open}/>:s.id===45?<Risk section={s} onOpen={open}/>:s.id===58?<Commission section={s} onOpen={open}/>:s.id===59?<Evaluation section={s}/>:s.id===60?<Closing section={s}/>:<GenericSection section={s} onOpen={open}/>}</div>)}</main><Appendix/><div className="chapter-indicator" aria-label="Current reading position"><span className="chapter-indicator-dot"/><span>{acts[(sections.find(s=>s.id===current)?.act||1)-1].short}</span><span>{pad(current)} / 60</span><a href="#sources" aria-label="Go to source archive">↗</a></div><Lightbox data={lightbox} onClose={()=>setLightbox(null)}/></>;
}
