import type {ReactNode} from 'react';
import AssetCrop, {type CropRect} from './AssetCrop';
import SourceImage from './SourceImage';
import './DesignEvolution.css';

type Detail = {url:string;title:string;source:string};
type Props = {onOpen:(detail:Detail)=>void};
type Trial = {name:string;src:string;rect:CropRect;source:string};

const initialRoles = [
  ['Sales employee','initial-01-sales-employee-overview.png'],
  ['Sales manager','initial-02-sales-manager-overview.png'],
  ['Design employee','initial-03-design-employee-overview.png'],
  ['Design manager','initial-04-design-manager-overview.png'],
  ['Sourcing employee','initial-05-sourcing-employee-overview.png'],
  ['Sourcing manager','initial-06-sourcing-manager-overview.png'],
  ['Production employee','initial-07-production-employee-overview.png'],
  ['Production manager','initial-08-production-manager-overview.png'],
  ['Marketing employee','initial-09-marketing-employee-overview.png'],
  ['Marketing manager','initial-10-marketing-manager-overview.png'],
  ['Costing & Pricing','initial-11-costing-pricing-overview.png'],
  ['Founder','initial-12-founder-overview.png'],
];

const trials:Trial[] = [
  {name:'Plum light',src:'/assets/research/ea2-p70-historical-iteration-01.png',rect:{x:69/3836,y:146/1248,w:809/3836,h:196/1248},source:'EA2 p70 / original header and frame studies'},
  {name:'Maroon geometry',src:'/assets/research/ea2-p71-historical-iteration-01.png',rect:{x:67/2770,y:145/542,w:812/2770,h:198/542},source:'EA2 p71 / original geometric header study'},
  {name:'Teal waves',src:'/assets/research/ea2-p71-historical-iteration-02.png',rect:{x:90/2495,y:188/786,w:1079/2495,h:266/786},source:'EA2 p71 / original teal wave study'},
  {name:'Light streaks',src:'/assets/research/ea2-p73-historical-iteration-01.png',rect:{x:89/2468,y:196/1716,w:1082/2468,h:268/1716},source:'EA2 p73 / original light-streak study'},
  {name:'Teal and red',src:'/assets/research/ea2-p73-historical-iteration-01.png',rect:{x:1348/2468,y:193/1716,w:1083/2468,h:266/1716},source:'EA2 p73 / original teal and red study'},
  {name:'The teal pattern',src:'/assets/research/ea2-p72-historical-iteration-01.png',rect:{x:97/2495,y:196/1664,w:1057/2495,h:264/1664},source:'EA2 p72 / original retained teal-pattern direction'},
];

const firstDraft='/assets/explorations/stage-02-sales-first-draft.jpg';
const finalSales='/assets/figma/figma_401-14913_sales-employee_v01@2x.png';

function StageHeading({number,title,children}:{number:string;title:string;children:ReactNode}){
  return <header className="evo-stage-heading"><span className="evo-stage-index">Stage {number}</span><div><h3 id={'evo-stage-'+number+'-title'}>{title}</h3><p>{children}</p></div></header>;
}

export default function DesignEvolution({onOpen}:Props){
  const inspect=(url:string,title:string,source:string)=>onOpen({url,title,source});
  return <div className="design-evolution">
    <div className="evo-prologue"><span>From a shared scaffold to the house’s own language</span><p>The structure came first. The distinctive character emerged through a deeper sales workflow, repeated visual trials and a decisive colour change.</p></div>

    <section className="evo-stage evo-stage-one" aria-labelledby="evo-stage-1-title">
      <StageHeading number="1" title="Twelve roles. One shared layout.">An atelieros wordmark, a powder-blue-to-peach field and dried-plum actions gave twelve perspectives a common starting point.</StageHeading>
      <div className="evo-atlas" aria-label="Twelve original Stage 1 role explorations">{initialRoles.map(([name,file],index)=>{
        const src='/assets/explorations/'+file;
        return <figure key={file} className={index<2?'evo-atlas-sales':''}><a href={src} onClick={event=>{event.preventDefault();inspect(src,name+' / Stage 1 exploration','Initial design exploration.zip / original supplied PNG');}} aria-label={'Inspect original '+name+' Stage 1 exploration'}><SourceImage src={src} alt={name+' original Stage 1 overview design'}/></a><figcaption>{name}{index<2&&<small>The role taken forward</small>}</figcaption></figure>;
      })}</div>
      <div className="evo-learning"><span>What changed</span><p>The common layout made the role system legible. But the repeated greeting, chips, tabs and summary cards still felt generic; it did not yet feel particular to Farah Khan World.</p><small>Team reflection / original initial explorations</small></div>
    </section>

    <section className="evo-stage evo-stage-two" aria-labelledby="evo-stage-2-title">
      <StageHeading number="2" title="Go deep on the sales desk.">Sales was the research-led hub. The next draft concentrated on the person carrying the client relationship across departments.</StageHeading>
      <div className="evo-draft-spread">
        <figure className="evo-draft-art"><a href={firstDraft} onClick={event=>{event.preventDefault();inspect(firstDraft,'Sales Employee / first-draft scaffold','Final Pitch Presentation, p14 / original embedded design artifact');}} aria-label="Inspect the complete original first-draft scaffold"><AssetCrop src={firstDraft} rect={{x:0,y:0,w:1,h:245/484}} alt="Exact header crop from the original first-draft scaffold, with Farah Khan World identity, plum frame, italic greeting and teal pattern"/></a><figcaption>First-draft header crop / Pitch p14. Select to inspect the complete original.</figcaption></figure>
        <div className="evo-draft-reading"><span className="evo-artifact-label">Sales Employee / first draft</span><h4>A more recognisable welcome.<br/>A more specific day.</h4><dl><div><dt>Identity</dt><dd>Farah Khan World replaced atelieros. Source Serif 4’s italic greeting and the teal architectural print brought the house into the workspace.</dd></div><div><dt>Daily work</dt><dd>The sales direction developed around quick actions, tasks, enquiries, appointments, quotes, active pieces and communication.</dd></div><div><dt>Depth over breadth</dt><dd>The twelve-role scaffold became a starting point. Sales became the place to resolve complete workflows.</dd></div></dl><small>The retained artifact documents the header scaffold; the developed panels are visible in the later sales frame.</small></div>
      </div>
    </section>

    <section className="evo-stage evo-stage-three" aria-labelledby="evo-stage-3-title">
      <StageHeading number="3" title="Finding the right temperature.">Plum gradients, geometric patterns, waves and streaks were tested alongside peach, blue and teal frames. These are selected crops from the original studies.</StageHeading>
      <div className="evo-trial-wall">{trials.map((trial,index)=><figure key={trial.name} className={index===trials.length-1?'evo-selected-direction':''}><a href={trial.src} onClick={event=>{event.preventDefault();inspect(trial.src,trial.name+' / original visual trial',trial.source);}} aria-label={'Inspect '+trial.name+' in the complete original study'}><AssetCrop src={trial.src} rect={trial.rect} alt={trial.name+' header crop from the original design study'}/></a><figcaption><span>{index===trials.length-1&&<strong>Selected direction</strong>}{trial.name}</span><small>{trial.source.split(' / ')[0]}</small></figcaption></figure>)}</div>
      <div className="evo-colour-decision"><div className="evo-colour-chip" aria-hidden="true"/><div><span>Founder feedback / team-reported</span><h4>Keep the calm.<br/>Bring in the warmth.</h4><p>The teal pattern stayed: its geometry echoed jewellery and architecture while supporting a calmer setting for data. Orange brought warmth without the weight of maroon.</p><div className="evo-colour-spec"><strong>#D8965D</strong><span>“Beige” in the supplied colour specification</span></div></div></div>
    </section>

    <section className="evo-stage evo-stage-four" aria-labelledby="evo-stage-4-title">
      <StageHeading number="4" title="Final focus. Two sales perspectives.">The final design scope follows sales from client and enquiry through quotation, piece and delivery. The other ten roles remain Stage 1 explorations.</StageHeading>
      <div className="evo-final-spread"><figure className="evo-final-art"><a href={finalSales} onClick={event=>{event.preventDefault();inspect(finalSales,'Final Sales Employee overview','Figma 401:14913 / native 2× export / designed state, example data');}} aria-label="Inspect the complete original final Sales Employee overview"><SourceImage src={finalSales} alt="Final Sales Employee overview with original teal patterned header, orange frame and daily work panels"/></a><figcaption>Shown: Sales Employee / native Figma export. Designed state; example data.</figcaption></figure><div className="evo-final-reading"><div className="evo-role-line"><span>Sales Employee</span><h4>Riya Shah</h4><p>Senior Client Associate</p><small>Daily execution, client context and the next action.</small></div><div className="evo-role-line"><span>Sales Manager</span><h4>Ananya Mehta</h4><p>Sales Manager</p><small>Team oversight, priorities and decisions.</small></div><p className="evo-final-note">Two levels of responsibility. A shared sales journey. Final role scope and design chronology confirmed by the team.</p></div></div>
    </section>
  </div>;
}
