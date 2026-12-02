import SourceImage from './SourceImage';
const artifacts:Record<number,{file:string;title:string}[]>={
  11:[{file:'ea2-p05-problem-statement-01',title:'Framing the operational challenge'}],
  13:[{file:'ea2-p07-stakeholder-map-01',title:'Stakeholder ecology'}],
  15:[{file:'ea2-p07-stakeholder-map-01',title:'The people and information behind the work'}],
  31:[{file:'ea2-p09-information-architecture-01',title:'Information architecture'}],
  33:[{file:'ea2-p10-workflow-01',title:'The proposed workflow'},{file:'ea2-p11-workflow-01',title:'Role-level handoffs'}],
  35:[{file:'ea2-p70-historical-iteration-01',title:'Early interface exploration'},{file:'ea2-p74-historical-iteration-01',title:'Developing the visual direction'}],
  38:[{file:'ea2-p14-color-system-01',title:'The original product colour system'},{file:'ea2-p16-typography-01',title:'The product typography'}],
  39:[{file:'ea2-p24-buttons-01',title:'Actions and controls'},{file:'ea2-p26-alerts-01',title:'Status and feedback'},{file:'ea2-p30-iconography-01',title:'Original interface iconography'}]
};
export default function EvidenceSpread({section}:{section:number}){
  const items=artifacts[section];if(!items)return null;
  return <div className={'evidence-visual-spread evidence-count-'+items.length}>{items.map(item=><figure key={item.file}><a href={'/assets/research/'+item.file+'.png'} target="_blank" rel="noreferrer"><SourceImage src={'/assets/research/'+item.file+'.png'} alt={item.title+' from the original EA2 submission'}/></a><figcaption>{item.title}<span>EA2 / Original artifact</span></figcaption></figure>)}</div>;
}
