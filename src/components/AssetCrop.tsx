import type {CSSProperties} from 'react';
import dimensions from '../data/image-dimensions.json';
export type CropRect={x:number;y:number;w:number;h:number};
export default function AssetCrop({src,rect,mobileRect,alt,className=''}:{src:string;rect:CropRect;mobileRect?:CropRect;alt:string;className?:string}){
  const size=(dimensions as Record<string,number[]>)[src]||[1512,982];
  const values=(crop:CropRect,prefix:string)=>({[prefix+'ratio']:crop.w*size[0]/(crop.h*size[1]),[prefix+'width']:100/crop.w+'%',[prefix+'left']:-crop.x/crop.w*100+'%',[prefix+'top']:-crop.y/crop.h*100+'%'});
  const style={...values(rect,'--crop-'),...(mobileRect?values(mobileRect,'--crop-mobile-'):{})} as CSSProperties;
  return <div className={'source-crop '+className} style={style}><img src={src} alt={alt} width={size[0]} height={size[1]} loading="lazy" decoding="async"/></div>;
}
