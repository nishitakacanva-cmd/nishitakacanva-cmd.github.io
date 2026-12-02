import {TypeScale} from './ProductSystem';
type Detail={url:string;title:string;source:string};
export default function TypeComposition({onOpen}:{onOpen:(detail:Detail)=>void}){
  const open=(url:string,title:string)=>onOpen({url,title,source:'Original EA2 / Product design system'});
  return <div className="type-composition"><div className="product-type-portrait"><span>Type in the product</span><div className="source-serif-specimen">Aa</div><h3>Source Serif 4</h3><p className="source-serif-sentence">Good afternoon,<br/>a new perspective.</p></div><div className="product-ui-type"><span>Interface / Data / Action</span><p className="poppins-specimen">Clarity,<br/>at every size.</p><div className="poppins-numerals">0123456789</div><h3>Poppins</h3><a href="/assets/research/ea2-p16-typography-01.png" onClick={e=>{e.preventDefault();open('/assets/research/ea2-p16-typography-01.png','Original product typography sheet');}}>Inspect the original type sheet ↗</a></div><TypeScale onOpen={onOpen}/></div>;
}
