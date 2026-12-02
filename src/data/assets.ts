const nativeFiles = Object.keys(import.meta.glob('/public/assets/figma/*.png', { eager: true, query: '?url', import: 'default' })).map(p => p.replace('/public', ''));
export const fallbackFrames: Record<string, string> = {
  '401:14913': 'ea2-p38-sales-dashboard-01', '237:6923': 'ea2-p38-sales-dashboard-02',
  '652:16357': 'ea2-p43-risk-radar-clients-01', '558:22443': 'ea2-p40-work-tasks-01',
  '656:17476': 'ea2-p41-work-tasks-01', '652:28889': 'ea2-p43-risk-radar-clients-02',
  '265:11741': 'ea2-p45-clients-01', '652:15081': 'ea2-p47-client-profile-01',
  '652:21055': 'ea2-p48-client-profile-tabs-01', '652:22828': 'ea2-p49-client-profile-preferences-01',
  '265:12192': 'ea2-p55-capture-enquiry-01', '776:30058': 'ea2-p56-appointments-01',
  '776:30910': 'ea2-p58-quotes-01', '789:26826': 'ea2-p59-quotes-01',
  '788:29446': 'ea2-p62-pieces-orders-01', '815:32560': 'ea2-p63-delivery-01',
  '838:32237': 'ea2-p64-invoice-01', '825:32042': 'ea2-p65-piece-record-01',
  '237:6983': 'ea2-p67-costing-01', '652:17361': 'ea2-p68-message-template-01',
  '366:13247': 'ea2-p70-historical-iteration-01', '51:16173': 'ea2-p14-color-system-01',
  '149:61647': 'ea2-p16-typography-01', '52:63617': 'ea2-p21-components-01',
  '13:3239': 'ea2-p24-buttons-01', '104:19430': 'ea2-p26-alerts-01',
  '67:24995': 'ea2-p32-charts-01', '438:19439': 'ea2-p18-sidebar-components-01'
};
export function resolveFrame(node: string) {
  const native = nativeFiles.find(p => p.includes(`figma_${node.replace(':', '-')}_`));
  const fallback = fallbackFrames[node];
  return { url: native || (fallback ? `/assets/research/${fallback}.png` : ''), native: !!native, node, source: native ? `Figma ${node} / ${node.startsWith("237:")?"Stage 1 overview":"Designed state"}` : `EA2 / Design artifact` };
}
export const roleFrames = [
  ['Sales', 'Employee', '237:6923'], ['Sales', 'Manager', '237:6929'],
  ['Design', 'Employee', '237:6935'], ['Design', 'Manager', '237:6941'],
  ['Sourcing', 'Employee', '237:6947'], ['Sourcing', 'Manager', '237:6953'],
  ['Production', 'Employee', '237:6959'], ['Production', 'Manager', '237:6965'],
  ['Marketing', 'Employee', '237:6971'], ['Marketing', 'Manager', '237:6977'],
  ['Costing', 'Pricing', '237:6983'], ['Founder', 'Overview', '237:6989']
];
export const sectionFrames: Record<number, [string, string][]> = {
  3: [['401:14913', 'Sales workspace, designed state']],
  14: [['237:6923', 'A salesperson’s daily priorities']],
  31: [['438:19439', 'Original navigation component']],
  34: [['265:12192', 'Capture enquiry form']],
  35: [['366:13247', 'Earlier exploration'], ['401:14913', 'Later sales composition']],
  36: [['366:13247', 'Earlier exploration; chronology requires confirmation'], ['401:14913', 'Orange and teal direction']],
  38: [['51:16173', 'Product colour source'], ['149:61647', 'Product type source']],
  39: [['13:3239', 'Button vocabulary'], ['104:19430', 'Alerts and feedback'], ['52:63617', 'Cards and status patterns']],
  41: [['401:14913', 'Atelier OS sales workspace']],
  43: [['237:6923', 'Sales overview']],
  44: [['558:22443', 'Task list'], ['656:17476', 'Task states']],
  46: [['652:28889', 'Client directory'], ['265:11741', 'Add client']],
  47: [['652:15081', 'Client overview'], ['652:21055', 'Linked relationship history'], ['652:22828', 'Preferences']],
  48: [['265:12192', 'Capture enquiry']],
  49: [['776:30058', 'Appointments'], ['652:17361', 'Message template']],
  50: [['776:30910', 'Sales quote view'], ['237:6983', 'Costing perspective'], ['789:26826', 'Quote state']],
  51: [['237:6935', 'Design employee'], ['237:6941', 'Design manager']],
  52: [['237:6947', 'Sourcing employee'], ['237:6953', 'Sourcing manager']],
  53: [['237:6959', 'Production employee'], ['237:6965', 'Production manager']],
  54: [['788:29446', 'Piece and order overview'], ['825:32042', 'Piece record detail']],
  55: [['815:32560', 'Delivery and aftercare'], ['838:32237', 'Invoices and payments']],
  56: [['237:6971', 'Marketing employee'], ['237:6977', 'Marketing manager']],
  57: [['237:6989', 'Founder overview'], ['237:6929', 'Sales manager']]
};
