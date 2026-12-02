import imageDimensions from '../data/image-dimensions.json';
import imagePreviews from '../data/image-previews.json';

export default function SourceImage({src,alt}:{src:string;alt:string}){
  const dimensions=(imageDimensions as Record<string,number[]>)[src]||[1280,720];
  const preview=(imagePreviews as Record<string,{preview:string}>)[src];
  return <img src={preview?.preview||src} alt={alt} width={dimensions[0]} height={dimensions[1]} loading="lazy" decoding="async"/>;
}
