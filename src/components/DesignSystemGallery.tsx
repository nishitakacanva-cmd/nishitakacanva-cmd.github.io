import {useState} from 'react';
import AssetCrop from './AssetCrop';
import {ButtonTypeStudy} from './ProductSystem';
import {resolveFrame} from '../data/assets';
import crops from '../data/feature-crops.json';
type Detail={url:string;title:string;source:string};
const iconFile='/assets/research/ea2-p30-iconography-01.png';
const workflowIcons=[{id:78,name:'Client'},{id:22,name:'Enquiry'},{id:12,name:'Appointment'},{id:49,name:'Quotation'},{id:14,name:'Certificate'},{id:103,name:'Task'},{id:48,name:'Risk'},{id:79,name:'Team'},{id:98,name:'Production'},{id:92,name:'Delivery'},{id:91,name:'Recognition'},{id:104,name:'Store'}];
export default function DesignSystemGallery({onOpen}:{onOpen:(detail:Detail)=>void}){
  const [iconStyle,setIconStyle]=useState('Outline');
  const sales=resolveFrame('401:14913');
  const quote=crops['50'][0];
  const open=(url:string,title:string)=>onOpen({url,title,source:'Original Atelier OS / Team design library'});
  return <div className="design-system-gallery">
    <div className="system-in-context"><div className="system-intro"><span>01 / The working language</span><h3>Small details.<br/>House-wide clarity.</h3></div><a href={sales.url} onClick={e=>{e.preventDefault();open(sales.url,'Actions in the sales workspace');}}><AssetCrop src={sales.url} rect={{x:.187,y:.275,w:.68,h:.031}} mobileRect={{x:.187,y:.275,w:.205,h:.031}} alt="Original quick actions from the Sales workspace"/></a></div>
    <ButtonTypeStudy onOpen={onOpen}/>
    <div className="component-anatomy"><div className="specimen-heading"><div><span>03 / Components in context</span><h3>The interface,<br/>unpacked.</h3></div><p>Priorities become actions.<br/>Actions retain their context.</p></div><div className="component-evidence-grid">
      <figure className="anatomy-header"><a href={sales.url} onClick={e=>{e.preventDefault();open(sales.url,'Original patterned sales header');}}><AssetCrop src={sales.url} rect={{x:.1984127,y:.10908168,w:.46957672,h:.11415525}} alt="Original sales header and priority chips"/></a><figcaption><strong>A clear first glance.</strong><span>Greeting / Urgent work / Priorities</span></figcaption></figure>
      <figure className="anatomy-tasks"><a href={sales.url} onClick={e=>{e.preventDefault();open(sales.url,'Original task component');}}><AssetCrop src={sales.url} rect={{x:.1984127,y:.32470827,w:.20833333,h:.22}} alt="Magnified original task filters and named next actions"/></a><figcaption><strong>A specific next action.</strong><span>Context / Due date / Priority</span></figcaption></figure>
      <div className="anatomy-records"><figure><a href={sales.url} onClick={e=>{e.preventDefault();open(sales.url,'Original active-piece component');}}><AssetCrop src={sales.url} rect={{x:.43650794,y:.61390157,w:.25132275,h:.21562659}} alt="Original active pieces and status component"/></a><figcaption><strong>The piece stays visible.</strong><span>Piece / Stage / Commitment</span></figcaption></figure><figure><a href={quote.file} onClick={e=>{e.preventDefault();open(quote.file,'Original quote decision state');}}><AssetCrop src={quote.file} rect={quote.rect} alt="Original quote identity, owner and decision state"/></a><figcaption><strong>The decision has a state.</strong><span>Quote / Owner / Status</span></figcaption></figure></div>
    </div></div>
    <div className="system-icon-spread"><div className="specimen-heading"><div><span>04 / Your original icon library</span><h3>A shared visual<br/>vocabulary.</h3></div><div className="icon-style-selector" role="group" aria-label="Original icon styles">{['Solid','Outline'].map(style=><button key={style} aria-pressed={iconStyle===style} onClick={()=>setIconStyle(style)}>{style}</button>)}</div></div><div className="workflow-icon-grid">{workflowIcons.map(({id,name})=>{const row=Math.floor(id/8),column=id%8,cx=(iconStyle==='Solid'?100:913)+column*64,cy=278+row*64;return <figure key={id}><AssetCrop src={iconFile} rect={{x:(cx-18)/1505,y:(cy-18)/1469,w:36/1505,h:36/1469}} alt=""/><figcaption>{name}</figcaption></figure>;})}</div><button className="inspect-system-link" onClick={()=>open(iconFile,'Complete original iconography sheet / Solid and Outline')}>Explore the complete original library <span aria-hidden="true">↗</span></button><p className="library-credit">Original source glyphs / Solid & Outline</p></div>
  </div>;
}
