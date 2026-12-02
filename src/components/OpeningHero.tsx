import { resolveFrame } from '../data/assets';
import previews from '../data/image-previews.json';
type Detail={url:string;title:string;source:string};

export default function OpeningHero({copy,onOpen}:{copy:string;onOpen:(detail:Detail)=>void}){
  const screen=resolveFrame('401:14913');
  const preview=(previews as Record<string,{preview:string}>)[screen.url]?.preview||screen.url;
  return <section id="section-01" data-section="1" data-pilot="true" className="opening-publication">
    <div className="opening-cover">
      <figure className="opening-photograph"><img src="/assets/brand/royal-bloom-craft.png" width="960" height="1080" alt="The making of A Royal Bloom: a carved emerald and necklace components on the jeweller’s workbench." fetchPriority="high"/><figcaption>A Royal Bloom / Farah Khan World</figcaption><span className="opening-number" aria-hidden="true">01</span></figure>
      <div className="opening-title"><div className="opening-meta"><span>Farah Khan World × ISDI</span><span>2026 / Product design</span></div><div className="opening-title-body"><p className="opening-product">Atelier OS.</p><h1>The art of<br/>working<br/>together.</h1><p className="opening-intro">{copy}</p></div><a className="opening-enter" href="#opening-product">Discover the workspace <span aria-hidden="true">↓</span></a></div>
    </div>
    <div className="opening-product-composition" id="opening-product"><div className="opening-product-caption"><p>The people behind the piece.<br/>The system behind the promise.</p><span>Atelier OS / Sales workspace</span></div><div className="opening-product-visual"><div className="opening-print"/><a className="opening-screen" href={screen.url} onClick={event=>{event.preventDefault();onOpen({url:screen.url,title:'Atelier OS sales workspace',source:screen.source});}} aria-label="Inspect the original Atelier OS sales workspace"><img src={preview} width="1512" height="1971" alt="Original Atelier OS sales dashboard with the house’s patterned teal header, tasks and client context." loading="lazy"/></a><a className="opening-ui-detail" href={screen.url} onClick={event=>{event.preventDefault();onOpen({url:screen.url,title:'Sales priorities / original frame',source:screen.source});}} aria-label="Inspect sales priorities"><div><img src={preview} alt="Magnified original sales dashboard priorities" loading="lazy"/></div><span>Your day. Your clients. Your next action.</span></a></div></div>
    <div className="opening-credits"><span>Research / Strategy / Interface</span><p>Fiza Ali · Anagha Shetty · Hetvi Mehta · Sanskruti Vispute · Nishita Bajaj · Arushi Dekate</p><a href="#section-02">The story begins ↓</a></div>
  </section>;
}
