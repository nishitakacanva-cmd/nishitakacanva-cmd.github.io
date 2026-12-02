import {useState,type CSSProperties} from 'react';
import tokens from '../data/product-tokens.json';
import './ProductSystem.css';
type Detail={url:string;title:string;source:string};
type Open=(detail:Detail)=>void;
const colourSource='/assets/explorations/colour-system-source-page-01.png';
const typeSource='/assets/explorations/typography-source-page-01.png';

export function ColourSystem({onOpen}:{onOpen:Open}){
  const [copied,setCopied]=useState('');
  async function copy(value:string){try{await navigator.clipboard.writeText(value);setCopied(value);}catch{setCopied(value+' selected');}}
  return <div className="colour-system"><div className="colour-system-heading"><div><span>Product palette / From the supplied colour system</span><h3>Warmth. Calm.<br/>Room to think.</h3></div><p>Orange frames the house.<br/>Teal organizes the information.<br/>Light surfaces give the work space.</p></div><div className="colour-ribbons">{tokens.colour.groups.map(group=><div className="colour-family" key={group.label}><div className="colour-ribbon">{group.swatches.map(swatch=><button key={swatch.hex} type="button" onClick={()=>copy(swatch.hex)} title={swatch.label+' / Copy '+swatch.hex} aria-label={'Copy '+swatch.label+' '+swatch.hex} style={{'--swatch':swatch.hex} as CSSProperties}><span>{swatch.hex}</span></button>)}</div><div className="colour-family-label"><strong>{group.label}</strong><span>{group.swatches.length} source tones</span></div></div>)}</div><div className="colour-system-footer"><a href={colourSource} onClick={e=>{e.preventDefault();onOpen({url:colourSource,title:'Supplied product colour system',source:'COLOUR System.pdf / Team design specification'});}}>Inspect the complete colour sheet ↗</a><span role="status" aria-live="polite">{copied?'Copied '+copied:'Select a colour to copy its hex value'}</span></div></div>;
}

export function TypeScale({onOpen}:{onOpen:Open}){
  const [selected,setSelected]=useState(0);
  const styles=tokens.typography.styles;
  const style=styles[selected];
  return <div className="type-scale"><div className="type-scale-heading"><span>The product type scale</span><h3>Character in the headline.<br/>Clarity in the detail.</h3></div><div className="type-scale-layout"><div className="type-scale-controls" role="group" aria-label="Product typography styles">{styles.map((item,i)=><button key={item.id} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>{item.label}</span><small>{item.size} / {item.line}</small></button>)}</div><div className="type-scale-preview"><div className="type-scale-sample" style={{fontFamily:JSON.stringify(style.family),fontWeight:style.weight_number,fontSize:style.size,lineHeight:style.line+'px'}}>Good afternoon,<br/>Riya.</div><div className="type-scale-meta"><strong>{style.family}</strong><p>{style.weight} / {style.size} size / {style.line} line</p><span>Aa Bb Cc Dd Ee Ff Gg<br/>0123456789</span></div><a href={typeSource} onClick={e=>{e.preventDefault();onOpen({url:typeSource,title:'Supplied product typography specification',source:'Typography.pdf / Team design specification'});}}>Inspect the original specification ↗</a></div></div></div>;
}

export function ButtonTypeStudy({onOpen}:{onOpen:Open}){
  const [selected,setSelected]=useState(2);
  const styles=tokens.typography.button_styles;
  const style=styles[selected];
  const original='/assets/research/ea2-p24-buttons-01.png';
  const open=()=>onOpen({url:original,title:'Original button variants and states',source:'EA2 / Original product design artifact'});
  return <div className="button-type-study"><div className="specimen-heading"><div><span>02 / Product button typography</span><h3>Small actions.<br/>A considered rhythm.</h3></div><div className="live-button-sizes" role="group" aria-label="Button typography sizes">{styles.map((item,i)=><button key={item.id} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}>{item.label}</button>)}</div></div><div className="live-button-stage" style={{'--specimen-size':style.size+'px','--specimen-line':style.line+'px'} as CSSProperties}><div><span>Filled</span><button type="button" className="product-button filled" onClick={open}>Add client</button></div><div><span>Outlined</span><button type="button" className="product-button outlined" onClick={open}>Create enquiry</button></div><div><span>Text</span><button type="button" className="product-button text" onClick={open}>View client <b aria-hidden="true">↗</b></button></div></div><div className="live-button-foot"><p>Poppins Semi Bold <span>{style.size} / {style.line}</span></p><a href={original} onClick={e=>{e.preventDefault();open();}}>Original variants & states ↗</a></div></div>;
}
