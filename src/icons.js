/* Reply All, 1998 — original 24-pixel system icons. No fonts or image requests. */
const RETRO_ICONS = (() => {
  const C = { ink:'#111111', navy:'#000080', gray:'#c0c0c0', white:'#ffffff', yellow:'#ffffb3', blue:'#4b73ff', teal:'#008080' };
  const r = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C[c]||c}"/>`;
  const p = (d,c) => `<path d="${d}" fill="${C[c]||c}"/>`;
  const svg = (content) => `<svg xmlns="http://www.w3.org/2000/svg" class="retro-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${content}</svg>`;
  const folderBack = p('M2 5H9V6H11V8H21V9H22V20H2Z','ink') + p('M3 6H9V7H10V9H21V19H3Z','yellow') + r(3,6,6,1,'white') + r(3,9,17,1,'white') + r(3,18,18,1,'gray') + r(3,20,19,1,'gray');
  const folderFront = p('M5 10H23V12H22V15H21V18H20V20H1V17H2V14H3V11H5Z','ink') + p('M5 11H22V12H21V15H20V18H19V19H2V17H3V14H4V12H5Z','yellow') + r(5,11,17,1,'white') + r(3,18,16,1,'gray');
  const folder = svg(folderBack);
  const folderOpen = svg(folderBack + folderFront);
  const envelopeShape = r(2,5,20,15,'navy') + r(3,6,18,13,'white') + r(3,20,19,1,'gray') + p('M3 7H5V9H7V11H9V13H11V14H13V13H15V11H17V9H19V7H21V9H19V11H17V13H15V15H13V16H11V15H9V13H7V11H5V9H3Z','navy') + p('M3 17H5V15H7V14H9V15H7V17H5V19H3Z','navy') + p('M15 14H17V15H19V17H21V19H19V17H17V15H15Z','navy');
  const documentShape = p('M5 2H15V3H17V5H19V22H5Z','ink') + p('M6 3H14V8H18V21H6Z','white') + p('M15 4H16V6H18V7H15Z','gray') + r(8,10,8,1,'navy') + r(8,13,8,1,'navy') + r(8,16,6,1,'navy') + r(8,19,4,1,'gray');
  const monitorShape = r(3,2,18,14,'ink') + r(4,3,16,12,'gray') + r(5,4,14,9,'navy') + r(6,5,12,7,'blue') + r(6,5,12,1,'white') + r(7,7,3,1,'white') + r(7,9,6,1,'white') + r(17,14,2,1,'teal') + r(10,16,4,3,'ink') + r(11,16,2,2,'gray') + r(6,19,12,3,'ink') + r(7,19,10,2,'gray') + r(7,19,10,1,'white');
  const calendarShape = r(3,4,18,18,'ink') + r(4,5,16,16,'white') + r(4,5,16,5,'navy') + r(5,6,14,1,'blue') + r(6,2,3,6,'ink') + r(7,2,1,5,'white') + r(15,2,3,6,'ink') + r(16,2,1,5,'white') + r(6,12,3,2,'gray') + r(11,12,3,2,'navy') + r(16,12,2,2,'gray') + r(6,16,3,2,'navy') + r(10,15,5,5,'navy') + r(11,16,3,3,'yellow') + r(16,16,2,2,'navy');
  const bookShape = p('M2 4H9V5H11V6H13V5H15V4H22V20H15V21H13V22H11V21H9V20H2Z','ink') + p('M3 5H9V6H11V20H9V19H3Z','white') + p('M13 6H15V5H21V19H15V20H13Z','yellow') + r(11,7,2,14,'navy') + r(5,8,4,1,'navy') + r(5,11,4,1,'gray') + r(5,14,4,1,'gray') + r(15,8,4,1,'navy') + r(15,11,4,1,'gray') + r(15,14,4,1,'gray');
  const orgShape = r(8,2,8,6,'ink') + r(9,3,6,4,'white') + r(10,4,4,1,'blue') + r(11,8,2,4,'navy') + r(4,11,16,2,'navy') + r(4,12,2,3,'navy') + r(18,12,2,3,'navy') + r(1,15,8,7,'ink') + r(2,16,6,5,'gray') + r(3,17,4,1,'white') + r(15,15,8,7,'ink') + r(16,16,6,5,'yellow') + r(17,17,4,1,'white');
  const briefcaseShape = p('M8 3H16V7H22V21H2V7H8Z','ink') + r(10,5,4,2,'gray') + r(3,8,18,5,'yellow') + r(3,8,17,1,'white') + r(3,14,18,6,'gray') + r(4,14,16,1,'white') + r(10,11,4,5,'ink') + r(11,12,2,3,'white') + r(4,18,16,1,'navy');
  const personShape = p('M9 2H15V3H17V10H15V12H9V10H7V3H9Z','ink') + p('M9 3H15V4H16V9H14V11H10V9H8V4H9Z','yellow') + r(9,3,6,2,'navy') + p('M8 12H16V13H19V15H21V22H3V15H5V13H8Z','ink') + p('M8 13H10V17H14V13H16V14H18V16H20V21H4V16H6V14H8Z','navy') + p('M10 12H14V14H13V16H11V14H10Z','white') + r(11,16,2,4,'blue') + r(6,20,12,1,'blue');
  const clockShape = p('M8 2H16V3H19V5H21V8H22V16H21V19H19V21H16V22H8V21H5V19H3V16H2V8H3V5H5V3H8Z','ink') + p('M8 3H16V4H18V6H20V8H21V16H20V18H18V20H16V21H8V20H6V18H4V16H3V8H4V6H6V4H8Z','white') + r(11,4,2,2,'navy') + r(11,18,2,2,'navy') + r(4,11,2,2,'navy') + r(18,11,2,2,'navy') + r(11,7,2,7,'navy') + r(12,12,5,2,'navy') + r(10,11,1,3,'gray');
  const warningShape = p('M10 2H14V5H16V8H18V11H20V15H22V21H2V15H4V11H6V8H8V5H10Z','ink') + p('M11 3H13V6H15V9H17V12H19V16H21V20H3V16H5V12H7V9H9V6H11Z','yellow') + r(11,7,2,7,'ink') + r(11,16,2,2,'ink') + r(4,19,16,1,'white');
  const speakerShape = p('M2 9H7V7H9V5H12V20H9V18H7V16H2Z','ink') + p('M3 10H8V8H10V7H11V18H10V17H8V15H3Z','gray') + r(3,10,3,1,'white') + r(10,8,1,9,'white');
  const gearShape = p('M9 1H15V4H18V3H21V6H20V9H23V15H20V18H21V21H18V20H15V23H9V20H6V21H3V18H4V15H1V9H4V6H3V3H6V4H9Z','ink') + p('M10 2H14V5H18V4H20V6H19V10H22V14H19V18H20V20H18V19H14V22H10V19H6V20H4V18H5V14H2V10H5V6H4V4H6V5H10Z','gray') + p('M9 7H15V8H17V10H18V14H17V16H15V17H9V16H7V14H6V10H7V8H9Z','navy') + p('M10 9H14V10H15V14H14V15H10V14H9V10H10Z','white') + r(6,5,3,1,'white') + r(10,2,4,1,'white');
  const assistantShape = p('M16 1H21V6H19V9H21V11H22V18H20V20H17V22H11V20H8V18H3V7H5V5H15V3H16Z','navy') + r(17,2,3,3,'gray') + r(17,2,3,1,'white') + r(17,5,2,4,'gray') + r(19,10,2,7,'gray') + r(17,17,3,2,'gray') + r(11,19,6,2,'gray') + r(9,17,3,2,'gray') + r(4,8,14,9,'white') + r(5,6,10,2,'gray') + r(5,9,12,6,'blue') + r(7,10,2,2,'white') + r(13,10,2,2,'white') + r(8,10,1,2,'navy') + r(14,10,1,2,'navy') + r(10,13,3,1,'navy') + r(6,16,10,1,'gray');
  const bankingShape = p('M11 1H13V3H16V5H19V7H22V10H2V7H5V5H8V3H11Z','navy') + p('M11 3H13V5H16V7H19V8H5V7H8V5H11Z','gray') + r(11,5,2,2,'white') + r(3,10,18,2,'ink') + r(4,10,16,1,'white') + r(4,12,4,7,'navy') + r(5,12,2,7,'white') + r(10,12,4,7,'navy') + r(11,12,2,7,'white') + r(16,12,4,7,'navy') + r(17,12,2,7,'white') + r(3,19,18,2,'ink') + r(4,19,16,1,'gray') + r(2,21,20,2,'navy');
  const consultingShape = p('M4 2H16V4H19V22H4Z','ink') + p('M5 3H15V6H18V21H5Z','white') + r(15,4,2,1,'gray') + r(7,17,2,2,'navy') + r(10,13,2,6,'teal') + r(13,9,2,10,'blue') + r(7,19,9,1,'ink') + r(7,6,6,1,'navy') + r(7,9,3,1,'gray');
  const commsShape = p('M17 3H21V18H17V17H14V15H10V20H7V14H3V7H9V6H13V5H17Z','ink') + p('M18 4H20V17H18V16H14V14H9V8H13V7H17V6H18Z','yellow') + r(4,8,4,5,'gray') + r(4,8,4,1,'white') + r(8,14,2,5,'gray') + r(18,5,1,10,'white') + r(13,3,1,2,'blue') + r(22,8,2,1,'blue') + r(22,12,2,1,'blue');
  const vcShape = p('M11 1H13V3H15V5H17V14H20V19H15V21H9V19H4V14H7V5H9V3H11Z','navy') + p('M11 3H13V5H15V15H9V5H11Z','white') + r(10,8,4,4,'navy') + r(11,9,2,2,'blue') + r(5,15,3,3,'blue') + r(16,15,3,3,'blue') + r(10,16,4,3,'gray') + r(11,19,2,4,'yellow') + r(9,20,1,2,'yellow') + r(14,20,1,2,'yellow');
  const entertainmentShape = r(2,7,20,15,'ink') + r(3,8,18,13,'gray') + r(4,11,16,9,'navy') + p('M3 3H8V2H13V1H21V5H16V6H11V7H3Z','ink') + p('M4 4H8V3H12V2H16V5H12V6H8V6H4Z','white') + r(17,2,3,2,'white') + r(7,3,2,3,'navy') + r(13,2,2,3,'navy') + r(4,8,16,1,'white') + p('M10 13H12V14H14V15H16V16H14V17H12V18H10Z','yellow');
  const salesShape = r(10,2,4,3,'ink') + r(11,2,2,2,'yellow') + p('M8 5H16V6H18V8H20V15H22V19H2V15H4V8H6V6H8Z','ink') + p('M8 6H16V7H17V9H19V15H5V9H7V7H8Z','yellow') + r(7,8,2,5,'white') + r(3,16,18,2,'gray') + r(3,16,18,1,'white') + r(4,19,16,3,'navy') + r(5,20,14,1,'gray');
  const badge = (shape) => svg(folderBack + folderFront + r(12,11,11,12,'white') + `<g transform="translate(12 11) scale(.45)">${shape}</g>`);
  const icons = {
    folder, folderClosed:folder, folderOpen,
    envelope:svg(envelopeShape),
    inbox:svg(r(5,2,14,14,'navy') + r(6,3,12,12,'white') + p('M6 4H8V6H10V8H14V6H16V4H18V6H16V8H14V10H10V8H8V6H6Z','navy') + p('M2 12H5V16H9V18H15V16H19V12H22V22H2Z','ink') + p('M3 13H4V17H8V19H16V17H20V13H21V21H3Z','gray') + r(4,20,16,1,'white')),
    sent:svg(envelopeShape + p('M15 1H19V3H21V5H23V7H21V9H19V11H15V8H10V4H15Z','navy') + p('M16 2H18V4H20V5H22V6H20V8H18V10H16V7H11V5H16Z','teal') + r(12,5,5,1,'white')),
    calendar:svg(calendarShape), computer:svg(monitorShape), document:svg(documentShape), orgchart:svg(orgShape), book:svg(bookShape),
    help:svg(bookShape + r(15,7,5,9,'navy') + r(16,8,3,1,'white') + r(18,9,1,2,'white') + r(17,11,1,2,'white') + r(17,14,1,1,'white')),
    warning:svg(warningShape), clock:svg(clockShape), settings:svg(gearShape),
    soundOn:svg(speakerShape + p('M15 8H17V10H18V15H17V17H15V15H16V10H15Z','navy') + p('M19 4H21V7H22V10H23V15H22V18H21V21H19V18H20V15H21V10H20V7H19Z','navy')),
    soundOff:svg(speakerShape + p('M15 7H17V9H19V7H21V10H20V12H19V13H20V15H21V18H19V16H17V18H15V15H16V13H17V12H16V10H15Z','navy')),
    briefcase:svg(briefcaseShape), personnel:svg(personShape), assistant:svg(assistantShape),
    banking:svg(bankingShape), bigtech:svg(monitorShape), consulting:svg(consultingShape), comms:svg(commsShape), vc:svg(vcShape), entertainment:svg(entertainmentShape), sales:svg(salesShape),
    folderBanking:badge(bankingShape), folderBigtech:badge(monitorShape), folderConsulting:badge(consultingShape), folderComms:badge(commsShape), folderVc:badge(vcShape), folderEntertainment:badge(entertainmentShape), folderSales:badge(salesShape),
    download:svg(r(10,1,4,11,'navy') + r(11,2,2,9,'blue') + p('M6 10H18V13H16V15H14V17H10V15H8V13H6Z','navy') + p('M8 11H16V12H14V14H12V15H10V13H8Z','blue') + r(3,18,18,5,'ink') + r(4,19,16,3,'gray') + r(5,19,14,1,'white') + r(17,21,2,1,'teal')),
    save:svg(p('M3 2H19V4H21V22H3Z','ink') + p('M4 3H18V5H20V21H4Z','navy') + r(7,3,10,7,'gray') + r(13,4,3,5,'ink') + r(6,13,12,8,'white') + r(8,15,8,1,'navy') + r(8,18,6,1,'navy')),
    start:svg(p('M12 2H18V4H21V10H18V12H16V16H12V18H9V22H5V20H2V14H5V10H8V6H12Z','navy') + p('M13 3H17V5H20V9H17V11H13V9H10V6H13Z','white') + p('M8 9H12V11H15V15H12V17H8V15H5V12H8Z','gray') + p('M5 15H8V17H11V19H8V21H5V19H3V16H5Z','white'))
  };
  Object.assign(icons,{word:icons.document,org:icons.orgchart,helpdesk:icons.help,induction:icons.book,friday:icons.calendar,records:icons.briefcase,sync:icons.assistant,mail:icons.envelope,industry:icons.folderOpen,sound:icons.soundOn,mute:icons.soundOff});
  return Object.freeze(icons);
})();

function retroIcon(name, size = 32) {
  const number = Number(size);
  const px = Number.isFinite(number) ? Math.min(128, Math.max(12, Math.round(number))) : 32;
  const source = Object.prototype.hasOwnProperty.call(RETRO_ICONS, name) ? RETRO_ICONS[name] : RETRO_ICONS.document;
  return source.replace('width="24" height="24"', `width="${px}" height="${px}"`);
}
// Upper-case alias for callers that prefer the previous integration spelling.
function RETRO_ICON(name, size = 32) { return retroIcon(name, size); }
