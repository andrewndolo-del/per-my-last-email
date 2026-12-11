/* Original code-native pixel illustrations. No external assets. */
function officePortrait(personId, size = 48) {
  const people = {
    ari: { skin:'#b27951', hair:'#282322', shirt:'#67847b', style:0, glasses:false },
    june: { skin:'#744a35', hair:'#261f23', shirt:'#b75c43', style:1, glasses:false },
    leila: { skin:'#be875d', hair:'#2c2524', shirt:'#576d9b', style:2, glasses:true },
    rowan: { skin:'#e4ba91', hair:'#716051', shirt:'#77834d', style:3, glasses:false },
    morgan: { skin:'#986345', hair:'#bab7a7', shirt:'#394d68', style:3, glasses:true },
    naila: { skin:'#754b36', hair:'#2c2523', shirt:'#8b5f7c', style:1, glasses:true },
    theo: { skin:'#d1a781', hair:'#42392e', shirt:'#6d7c6c', style:0, glasses:true }
  };
  const p = people[personId] || { skin:'#c29771',hair:'#343131',shirt:'#707a90',style:0,glasses:false };
  const hair = [
    'M14 13H18V8H34V12H39V21H32V17H20V21H14Z',
    'M10 18H13V10H18V6H33V10H38V15H41V39H34V21H19V36H11Z',
    'M12 16H16V8H34V12H38V36H33V18H27V15H21V21H15V32H12Z',
    'M14 14H18V10H34V14H39V23H34V18H20V24H14Z'
  ];
  return `<svg class="office-portrait" width="${Number(size)||48}" height="${Number(size)||48}" viewBox="0 0 48 48" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" fill="#d9d7c3"/><g shape-rendering="crispEdges"><path d="M6 48V39H13V34H22V29H29V34H36V39H43V48Z" fill="${p.shirt}"/><rect x="21" y="29" width="9" height="9" fill="${p.skin}"/><path d="M16 15H34V20H37V28H33V33H28V36H22V33H17V27H14V20H16Z" fill="${p.skin}"/><path d="${hair[p.style]}" fill="${p.hair}"/><rect x="19" y="23" width="3" height="3" fill="#282224"/><rect x="29" y="23" width="3" height="3" fill="#282224"/><rect x="23" y="30" width="7" height="2" fill="#74402e"/><path d="M17 36L25 43L33 36L29 46H21Z" fill="#eee9d6"/>${p.glasses?'<path d="M17 21H24V28H17ZM27 21H34V28H27ZM24 24H27" stroke="#2e3238" stroke-width="1.5" fill="none"/>':''}${personId==='morgan'?'<path d="M23 40H27L29 48H21Z" fill="#95493e"/>':''}</g></svg>`;
}

function officeScene(roomId) {
  const room = ['reception','studio','analytics','boardroom','finance','records'].includes(roomId) ? roomId : 'reception';
  const tile = (x,y,w,h,fill,stroke='#3e4c49') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const plant = (x,y) => `<g transform="translate(${x},${y})"><rect x="-9" y="8" width="22" height="19" fill="#a5764e" stroke="#3f4334" stroke-width="2"/><path d="M0 9V-23H8V9M0-5H-15V-17H-24V-28H-14V-19H0M8-9H23V-24H31V-15H25V0H8" fill="#517652"/><path d="M-1-10H-9V-24H-1M13-11H20V-31H13" fill="#72906a"/></g>`;
  const chair = (x,y,c='#5d7981') => `<g transform="translate(${x},${y})">${tile(-15,-8,31,20,c)}${tile(-13,13,27,19,c)}<path d="M0 33V42M-15 43H16" stroke="#3e4546" stroke-width="3"/></g>`;
  const monitor = (x,y) => `<g transform="translate(${x},${y})">${tile(0,0,47,32,'#cccbb6')}${tile(5,5,37,21,'#12515b')}<path d="M11 13H32M11 18H25" stroke="#88c7ab" stroke-width="2"/><rect x="18" y="33" width="12" height="7" fill="#706e65"/><rect x="9" y="40" width="31" height="4" fill="#9e9d8e"/></g>`;
  const desk = (x,y,wide=140) => `<g transform="translate(${x},${y})">${tile(0,0,wide,54,'#a5916b')}${tile(4,55,11,26,'#74694f')}${tile(wide-15,55,11,26,'#74694f')}${monitor(13,-23)}${tile(18,25,42,12,'#cfcdba')}${tile(wide-39,6,24,30,'#f4f0d8')}<path d="M${wide-34} 14H${wide-19}M${wide-34} 20H${wide-23}" stroke="#a1a393" stroke-width="2"/></g>`;
  const cabinet = (x,y,cols=1) => `<g transform="translate(${x},${y})">${Array.from({length:cols},(_,i)=>`${tile(i*44,0,42,100,'#8d9d98')}${[6,38,70].map(j=>`${tile(i*44+4,j,34,27,'#a8b6ac')}<rect x="${i*44+14}" y="${j+9}" width="14" height="4" fill="#5b6864"/>`).join('')}`).join('')}</g>`;
  const paper = (x,y,w=27,h=34,c='#f4efda') => `${tile(x,y,w,h,c)}<path d="M${x+5} ${y+9}H${x+w-5}M${x+5} ${y+15}H${x+w-9}" stroke="#9c9b8d" stroke-width="2"/>`;
  const window = (x,y,w=104) => `<g transform="translate(${x},${y})">${tile(0,0,w,67,'#bad7cd')}<path d="M0 23H${w}M0 47H${w}M${w/2} 0V67" stroke="#667a75" stroke-width="3"/>${Array.from({length:4},(_,i)=>`<path d="M0 ${i*6+4}H${w}" stroke="#dae3d5" stroke-width="3"/>`).join('')}</g>`;
  let furniture = '';
  if(room==='reception') furniture = `${window(424,25,145)}${plant(620,159)}${tile(84,108,242,67,'#bca784')}${tile(97,122,215,8,'#ddd0ac')}${monitor(132,85)}${paper(258,109)}${tile(100,27,210,49,'#e5e2c9')}<text x="205" y="48" text-anchor="middle" fill="#354b48" font-size="13" font-family="monospace" letter-spacing="2">HALCYON GROUP</text><text x="205" y="65" text-anchor="middle" fill="#5d6c60" font-size="8" font-family="monospace">THE FUTURE IS MEASURABLE.</text>${chair(419,143)}${chair(479,143)}<rect x="390" y="200" width="145" height="10" fill="#6f8c82"/>`;
  if(room==='studio') furniture = `${window(54,23,124)}${desk(72,126,162)}${chair(150,197,'#ad6b58')}${desk(383,126,165)}${chair(466,195,'#687f98')}${tile(258,30,100,70,'#79765e')}${paper(265,38,32,38,'#e9d691')}${paper(310,40,39,27,'#d7b9b5')}${paper(304,75,43,17,'#bdd0c0')}${plant(610,146)}`;
  if(room==='analytics') furniture = `${desk(54,127,164)}${chair(137,191,'#607999')}${desk(411,127,170)}${chair(494,191,'#899571')}${tile(252,24,120,76,'#f0eedd')}<path d="M267 80H356M272 81V40" stroke="#666c67" stroke-width="2"/><rect x="284" y="61" width="16" height="19" fill="#678984"/><rect x="308" y="53" width="16" height="27" fill="#678984"/><rect x="332" y="35" width="16" height="45" fill="#233f7b"/><text x="313" y="96" text-anchor="middle" font-size="7" font-family="monospace" fill="#626459">ACTIVITY / PILOT</text>${cabinet(610,90)}`;
  if(room==='boardroom') furniture = `${window(48,22,120)}${window(506,22,120)}${tile(253,21,170,65,'#efedcf')}<text x="338" y="56" text-anchor="middle" font-size="27" font-family="monospace" font-weight="bold" fill="#263c72">+47%</text><text x="338" y="72" text-anchor="middle" font-size="8" font-family="monospace" fill="#636954">A RECORD WEEK.</text>${[223,329,435].map(x=>chair(x,98,'#596a73')).join('')}${tile(170,126,324,57,'#9d8963')}${[223,329,435].map(x=>chair(x,202,'#596a73')).join('')}${paper(228,135)}${paper(408,137)}${plant(604,151)}`;
  if(room==='finance') furniture = `${cabinet(64,93,3)}${desk(296,128,190)}${chair(385,192,'#926e89')}${tile(510,29,94,78,'#efedcf')}<path d="M520 45H595M520 57H595M520 69H595M520 81H595M556 39V95" stroke="#a6ac98" stroke-width="1.5"/><text x="557" y="40" text-anchor="middle" font-size="7" font-family="monospace" fill="#40524e">BONUS / PILOT</text>${plant(615,156)}${paper(418,131,43,30)}`;
  if(room==='records') furniture = `${cabinet(55,53,4)}${cabinet(458,53,4)}${tile(275,75,110,91,'#a5afa1')}${tile(288,84,84,36,'#727f79')}${tile(284,123,91,28,'#c7cbbb')}${paper(308,53,44,47)}${paper(321,157,43,31)}<path d="M305 97H355" stroke="#b8cec2" stroke-width="4"/>${tile(259,194,32,30,'#b1a98d')}${paper(262,190,22,17,'#d8d4b7')}<text x="331" y="228" text-anchor="middle" font-family="monospace" font-size="8" fill="#b6d1c5">NOTHING IS EVER REALLY DELETED.</text>`;
  const dots = Array.from({length:27},(_,i)=>`<path d="M${(i%9)*80+25} ${Math.floor(i/9)*49+119}h3" stroke="#98aea1" stroke-width="2"/>`).join('');
  return `<svg class="office-scene-svg" viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><pattern id="floor-${room}" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#78958a"/><path d="M0 0H48V48" fill="none" stroke="#6c8b80" stroke-width="1"/></pattern></defs><rect width="680" height="250" fill="#d3d8c4"/><rect y="105" width="680" height="145" fill="url(#floor-${room})"/><path d="M0 103H680M0 106H680" stroke="#4c6a60" stroke-width="3"/>${dots}<g shape-rendering="crispEdges">${furniture}</g><rect y="244" width="680" height="6" fill="#385c53"/></svg>`;
}
