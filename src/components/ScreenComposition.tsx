import {resolveFrame} from '../data/assets';
import SourceImage from './SourceImage';
type Detail={url:string;title:string;source:string};
export default function ScreenComposition({onOpen}:{onOpen:(detail:Detail)=>void}){
  return <div className="screen-composition"><div className="screen-composition-ground"/><div className="screen-composition-caption"><span>Atelier OS</span><p>One connected house.</p></div>{[{node:'401:14913',title:'Sales workspace',position:'main'},{node:'652:15081',title:'Client relationship',position:'profile'},{node:'652:16357',title:'Commitment risk',position:'risk'}].map(item=>{const frame=resolveFrame(item.node);return frame.url?<a className={'composed-screen composed-screen-'+item.position} key={item.node} href={frame.url} onClick={e=>{e.preventDefault();onOpen({url:frame.url,title:item.title,source:frame.source});}} aria-label={'Inspect '+item.title}><SourceImage src={frame.url} alt={item.title+' / original Atelier OS Figma design'}/><span>{item.title} <span aria-hidden="true">↗</span></span></a>:null;})}</div>;
}
