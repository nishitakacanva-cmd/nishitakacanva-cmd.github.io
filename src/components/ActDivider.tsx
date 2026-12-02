const images=['royal-bloom-craft.png','pitch/farah-at-work.png','pitch/campaign-noir.jpg','pitch/gemstone-craft.png','pitch/rings-macro.png','pitch/campaign-gold.png'];
export default function ActDivider({act,name,intro,range}:{act:number;name:string;intro:string;range:string}){
  return <header className={'act-divider photographic-act act-'+act}><img className="act-background" src={'/assets/brand/'+images[act-1]} alt="" loading="lazy"/><div className="act-shade"/><span className="act-supergraphic" aria-hidden="true">{String(act).padStart(2,'0')}</span><div className="act-editorial"><span>Act {String(act).padStart(2,'0')} / {range}</span><h2>{name}</h2><p>{intro}</p></div></header>;
}
