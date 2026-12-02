import cropData from '../data/feature-crops.json';
import imageDimensions from '../data/image-dimensions.json';
import imagePreviews from '../data/image-previews.json';
import { resolveFrame } from '../data/assets';
type Crop={node:string;title:string;caption:string;rect:{x:number;y:number;w:number;h:number}};
type LightboxData={url:string;title:string;source:string};
export default function FeatureCrops({section,onOpen}:{section:number;onOpen:(data:LightboxData)=>void}){
  const crops=(cropData as Record<string,Crop[]>)[String(section)];
  if(!crops?.length)return null;
  return <div className="feature-crops"><div className="crop-heading"><h3>A closer reading.</h3><p>Magnified regions of the same original interface. Select a detail to inspect the full frame.</p></div><div className="crop-gallery">{crops.map((crop,i)=>{
    const frame=resolveFrame(crop.node);if(!frame.url)return null;
    const dimensions=(imageDimensions as Record<string,number[]>)[frame.url]||[1512,982];
    const preview=(imagePreviews as Record<string,{preview:string}>)[frame.url];
    const {x,y,w,h}=crop.rect;
    return <figure key={crop.title}><a href={frame.url} onClick={e=>{e.preventDefault();onOpen({url:frame.url,title:crop.title,source:frame.source});}} aria-label={`Inspect ${crop.title} in its full original frame`}><div className="crop-window" style={{aspectRatio:(w*dimensions[0])/(h*dimensions[1])}}><img src={frame.url} alt={crop.title} width={dimensions[0]} height={dimensions[1]} loading="lazy" decoding="async" style={{width:`${100/w}%`,left:`${-x/w*100}%`,top:`${-y/h*100}%`}}/></div></a><figcaption><span>{String(i+1).padStart(2,'0')}</span><div><h4>{crop.title}</h4><p>{crop.caption}</p><small>Original Figma {crop.node} · designed state</small></div></figcaption></figure>;
  })}</div></div>;
}
