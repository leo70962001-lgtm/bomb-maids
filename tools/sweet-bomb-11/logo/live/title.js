(()=>{
const {E}=window, reduced=matchMedia('(prefers-reduced-motion: reduce)');
E.animBase='tools/sweet-bomb-11/logo/live/anim/';
const ui=document.createElement('div');
ui.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4;display:none';
document.getElementById('art').append(ui);

const love='<path d="M0 5C-16-5-5-10 0-5C5-10 16-5 0 5Z" fill="#fff1cb"/>';
function text(s,x,y,size,color,extra=''){return '<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="900" fill="'+color+'" '+extra+'>'+s+'</text>'}
function pill(x,y,w,h,on){
 return '<rect x="'+x+'" y="'+(y+2)+'" width="'+w+'" height="'+h+'" rx="'+h/2+'" fill="#5d203b" stroke="#3a1831" stroke-width="2"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+h/2+'" fill="'+(on?'url(#candy)':'#fff1d5')+'" stroke="#ffcf87" stroke-width="1.5"/><rect x="'+(x+2.5)+'" y="'+(y+2.5)+'" width="'+(w-5)+'" height="'+(h-5)+'" rx="'+(h-5)/2+'" stroke="'+(on?'#ffdcbd':'#dd837f')+'" stroke-dasharray="2 2" stroke-width=".8" fill="none"/>';
}
function dessert(){
 const berry='<path d="M-6-2Q-5-7 0-5Q6-7 6-2Q5 4 0 7Q-5 5-6-2" fill="#f84761" stroke="#8d2747"/><path d="M0-4L-5-8L-1-7L1-10L2-7L6-8L3-4Z" fill="#86d396" stroke="#487857" stroke-width=".65"/><path d="M-3-2v1M2-1v1M0 2v1" stroke="#ffdd9a" stroke-linecap="round"/>';
 const slogan={zh:'把今晚，還給你最在乎的人。',ja:'大切な人と過ごす夜を、あなたに。',en:'Tonight is yours again.'}[LANG];
 let a=text(slogan,160,112,10.4,'#fff3ce','stroke="#55223e" stroke-width="2.5" paint-order="stroke"');
 a+='<g id="dessert" stroke-linejoin="round" stroke-linecap="round"><g transform="translate(160 160)"><circle cy="3" r="38" fill="#56213b"/><circle r="38" fill="#fff9e8" stroke="#813448" stroke-width="1.4"/><circle r="36" fill="none" stroke="#e5a450" stroke-width="1.2"/><circle r="33.5" fill="#ffe5cf" stroke="#eeab79" stroke-dasharray="1 3"/><circle cy="1.4" r="30.6" fill="#942345"/><circle r="30.5" fill="url(#candy)" stroke="#ffd079"/><circle r="28" fill="none" stroke="#ffecc7" stroke-dasharray="1.5 2" stroke-width=".8"/></g>';
 a+='<g transform="translate(160 160) scale(1.25) translate(-160 -170)" stroke="#75404d" stroke-width="1.2" fill="#ffcf77"><g transform="translate(71 0)"><path d="M44 150V160Q44 164 48 165L46 188Q48 193 51 188L49 165Q53 164 53 160V150L51 159H50L49 150H48L47 159H46Z"/><path d="M48 172V186" stroke="#fff6bc"/></g><g transform="translate(-71 0)"><path d="M270 165Q262 160 268 151Q272 146 276 151Q282 160 273 165L274 188Q272 193 269 188Z"/><path d="M268 157Q268 153 271 152M271 172V186" stroke="#fff6bc" fill="none"/></g></g>';
 a+=text('PRESS',160,154,8.6,'#fff2cf','letter-spacing="1"')+text('START',160,168,13.2,'#fffdee','stroke="#a1264b" stroke-width="1.6" paint-order="stroke"');
 a+='<g transform="translate(160 178) scale(.76)">'+berry+'</g></g>';
 const hint={zh:'點一下或按',ja:'タップまたは',en:'Tap or press'}[LANG];
 a+='<rect x="95" y="199" width="130" height="15" rx="7.5" fill="#512340" opacity=".92"/>'+text(hint,130,210,8.4,'#fff5db');
 for(const [x,w,key] of [[168,15,'Z'],[201,30,'Enter']])a+='<rect x="'+(x-w/2)+'" y="201" width="'+w+'" height="11" rx="3" fill="#ffe6cb"/>'+text(key,x,209.5,8,'#752744');
 return a+text('/',181,210,8,'#ffceba');
}
// Enamel dessert, duelling utensils, album and porcelain dial.
const dishes=[
 '<path d="M-13 7L-12-4L3-10L13-3V9Q-2 14-13 7" fill="#ffc35c"/><path d="M-12 2Q0 7 12 2V5Q0 10-12 5Z" fill="#e63259" stroke="none"/><path d="M-13-5L3-10L13-4V0Q10 4 7 0Q4 5 0 1Q-5 5-7 0Q-10 2-13-1Z" fill="#fff9e7"/><path d="M-5-9Q-8-13-3-14H1Q6-13 3-8L0-5Q-3-5-5-9Z" fill="#f23d61"/><path d="M-5-15L-1-14L1-17L3-13L-2-13Z" fill="#64b15d"/><path d="M-4-11h2M0-9h1" stroke="#fff2aa"/>',
 '<g transform="rotate(-43)"><path d="M-5-14V-7Q-5-4-1-3L-2 13Q0 16 2 13L1-3Q5-4 5-7V-14" fill="url(#steel)"/><path d="M-1.7-14V-8M1.7-14V-8" stroke="#602b48"/><path d="M-2 5H2V13Q0 16-2 13Z" fill="#ff6b8b"/></g><g transform="rotate(43)"><path d="M-1-3C-11-10 0-21 5-12Q8-6 1-3L2 12Q0 16-2 12Z" fill="url(#lid)"/><path d="M-3-9Q-3-12 0-13" fill="none" stroke="white"/><path d="M-2 5H2V13Q0 16-2 13Z" fill="#56ccb8"/></g><circle r="2.4" fill="#ffdf6d"/>',
 '<g transform="rotate(-17)"><rect x="-12" y="-12" width="16" height="22" rx="2" fill="#53b3c5"/><path d="M-10-8H1M-10-5H0" stroke="#fff7ce"/></g><g transform="rotate(13)"><rect x="-6" y="-12" width="18" height="24" rx="2.5" fill="#ffefbc"/><rect x="-4" y="-10" width="14" height="17" rx="1" fill="#ec668c"/><path d="M3-7L5-3L9-2L6 1L7 5L3 3L-1 5L0 1L-3-2L1-3Z" fill="#fff4ab"/><path d="M0 9H6" stroke="#b2674d"/></g>',
 Array.from({length:8},(_,i)=>'<g transform="rotate('+45*i+')"><path d="M-3-7L-3-13Q0-15 3-13L3-7" fill="#a88be8"/></g>').join('')+'<circle r="10.3" fill="#cfabff"/><circle r="5" fill="#fff5d7"/>'
];

// One quadrant of the serving tray. Use the same polar coordinates for drawing and picking.
const spacing=20.6;
const polar=(i,r=161)=>{
 const angle=(197.2+spacing*i)*Math.PI/180;
 return [322+r*Math.cos(angle),240+r*Math.sin(angle)];
};
function offset(home){
 const u=reduced.matches||home.trayAt==null?1:Math.min(1,Math.max(0,(home.t-home.trayAt)/20));
 return 218*ease(home.fold||0)+112*(1-u)**3;
}
const sat=v=>Math.max(0,Math.min(1,v));
const ease=v=>v*v*(3-2*v);
function position(home){
 const s=home.spin;
 if(!s||reduced.matches)return home.turn;
 return s.from+(home.turn-s.from)*ease(sat((home.t-s.at-4)/s.duration));
}
E.turnTray=(home,delta)=>{
 const from=position(home);
 home.turn+=delta;
 home.sel=(home.turn%4+4)%4;
 home.spin={from,at:home.t,duration:Math.min(28,16+Math.round(Math.abs(home.turn-from)*3))};
 E.audio.sfx('select');
};
E.trayInput=(home,p)=>{
 const dx=offset(home),x=p.x-dx,y=p.y-dx*.72;
 if(p.pressed){
  E.input.tapped=false;
  home.dragTray=null;
  if(p.x>=42&&p.x<=146&&p.y>=153&&p.y<=179)return true;
  if(p.y>=182&&p.y<=209&&Math.abs(p.x-94)>=20&&Math.abs(p.x-94)<=47){
   E.turnTray(home,p.x<94?-1:1);return false;
  }
  const r=Math.hypot(x-322,y-240);
  if(r>=132&&r<=201&&y<222)home.dragTray={angle:Math.atan2(y-240,x-322),x,y};
 }
 const drag=home.dragTray;
 if(!drag||p.down)return false;
 home.dragTray=null;
 const delta=Math.atan2(y-240,x-322)-drag.angle;
 const turn=Math.atan2(Math.sin(delta),Math.cos(delta));
 if(Math.abs(turn)>.11){
  E.turnTray(home,-Math.sign(turn)*Math.min(3,Math.max(1,Math.round(Math.abs(turn)*180/(spacing*Math.PI)))));
  return false;
 }
 if(Math.hypot(x-drag.x,y-drag.y)>16)return false;
 const current=position(home);
 for(let j=Math.floor(current)-2;j<=Math.ceil(current)+3;j++){
  const [cx,cy]=polar(1+j-current);
  if(Math.hypot(x-cx,y-cy)>26)continue;
  if(j===home.turn)return Math.abs(current-home.turn)<.05;
  E.turnTray(home,j-home.turn);break;
 }
 return false;
};
const topper='<circle cy="2" r="22.5" fill="#39314a" opacity=".48"/><circle r="22" fill="#7b8797" stroke="#494358" stroke-width="1.1"/><circle r="21" fill="url(#steel)" stroke="white" stroke-width=".65"/><circle r="18.7" fill="url(#lid)" stroke="#656e83" stroke-width=".85"/><path d="M-15-4Q-12-15 0-15" fill="none" stroke="white" stroke-linecap="round" stroke-width="2.3"/><path d="M4 15Q13 13 15 6" fill="none" stroke="#f2f9ff" stroke-linecap="round" stroke-width="1.6"/><circle cy="1.5" r="5.2" fill="#555c70"/><circle r="4.6" fill="url(#knob)" stroke="#59657b"/><circle cx="-1.5" cy="-1.8" r="1.25" fill="white"/><path d="M9-15L10-12L13-11L10-10L9-7L8-10L5-11L8-12Z" fill="white"/>';
const chinaDefs='<defs><linearGradient id="steel" x2=".6" y2="1"><stop stop-color="#fff9ef"/><stop offset=".45" stop-color="#8c8297"/><stop offset=".65" stop-color="#ece4ec"/><stop offset="1" stop-color="#7c718d"/></linearGradient><linearGradient id="lid" x1=".2" y1="0" x2=".83" y2="1"><stop stop-color="#adbccd"/><stop offset=".31" stop-color="#f8fcff"/><stop offset=".46" stop-color="#dbe4ec"/><stop offset=".56" stop-color="#9faec0"/><stop offset=".77" stop-color="#778597"/><stop offset="1" stop-color="#ced7ea"/></linearGradient><radialGradient id="knob" cx=".3" cy=".22" r=".8"><stop stop-color="white"/><stop offset=".55" stop-color="#dbe6f4"/><stop offset="1" stop-color="#647084"/></radialGradient><linearGradient id="china" x2=".65" y2=".85"><stop stop-color="white"/><stop offset=".7" stop-color="#fff1da"/><stop offset="1" stop-color="#dda5a2"/></linearGradient><clipPath id="trayClip"><rect width="320" height="222"/></clipPath></defs>',chinaRim='<circle r="201" fill="#482033" opacity=".45"/><circle r="198" fill="url(#china)" stroke="#582340" stroke-width="2"/><circle r="195" fill="none" stroke="#d78c56" stroke-width="1.5"/><circle r="191" fill="none" stroke="#e9ba86" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round"/><circle r="133" fill="#efc7c5" stroke="#ca8d7a"/><circle r="129" fill="#fffbef" stroke="#fff8dc" stroke-width="2"/><circle r="125" fill="none" stroke="#e1a46b"/>';
E.menuBell=closed=>{
 const label=(closed?{zh:'選單',ja:'メニュー',en:'Menu'}:{zh:'收起',ja:'閉じる',en:'Hide'})[LANG];
 return '<circle r="24" fill="#fffaea" stroke="#973a58" stroke-width="1.5"/><circle r="21.7" fill="none" stroke="#ecaa61"/><g transform="scale(.82)">'+topper+'</g><path d="M-24 10H24L21 16L24 22H-24L-21 16Z" fill="#bd2053" stroke="#ffe5aa"/>'+text(label,0,19,8.2,'#fff9df');
};
E.plateSkin={chinaDefs,chinaRim};
E.foldTitle=h=>{
 const tapped=E.pointer.pressed&&Math.hypot(E.pointer.x-290,E.pointer.y-192)<26;
 const back=E.menuPressed('b')||E.menuPressed('start');
 if(tapped||h.folded&&(E.menuPressed('a')||E.menuDir())){
  h.bellAt=h.t;h.folded=!h.folded;h.dragTray=null;E.input.tapped=false;E.audio.sfx(h.folded?'cancel':'select');
 }
 const goal=h.folded?1:0;
 h.fold=reduced.matches?goal:sat((Math.round(h.fold*14)+(goal?1:-1))/14);
 return !back&&(tapped||h.folded||h.fold>0);
};
// Two rings share the same centres for painting and pointer input.
E.roomTraySize=106;
const places=[[87,12],[87,34],[87,56],[87,78],[54,71],[54,19]].map(([radius,deg])=>{
 const a=deg*Math.PI/180;
 return [320-radius*Math.cos(a),222-radius*Math.sin(a)];
});
E.platePoint=i=>places[i];
E.roomButton={x:301,y:203,r:17.4*.9,hit:16};
E.plateHit=(x,y,amount)=>{
 const bell=E.roomButton;
 if(Math.hypot(x-bell.x,y-bell.y)<bell.hit)return {kind:'fold'};
 if(amount===1){
  for(let i=0;i<6;i++){const [cx,cy]=E.platePoint(i);if(Math.hypot(x-cx,y-cy)<bell.hit)return {kind:'tab',i}}
 }
 return null;
};

// Lace is drawn behind the porcelain. The hit circle never moves with the bounce.
const lace=Array.from({length:20},(_,n)=>'<g transform="rotate('+n*18+')"><circle cy="-24" r="4" fill="#c22b56"/><circle cy="-25.5" r="1.25" fill="#fff1bc"/></g>').join('');
const star='<path d="M0-6 Q1-1 5 0 Q1 1 0 6 Q-1 1-5 0 Q-1-1 0-6" fill="#ffcf4c" stroke="#ac5931" stroke-width=".65"/>';
const sparkleSet=[[-19,-16],[20,-13],[15,20],[-20,14]].map(([x,y])=>'<g transform="translate('+x+' '+y+')">'+star+'</g>').join('');
function tray(home){
 const labels=home.items();
 const motto={zh:'把今晚，還給你最在乎的人。',ja:'大切な人と過ごす夜を、あなたに。',en:'Tonight is yours again.'}[LANG];
 let s=chinaDefs+'<defs><clipPath id="silverFace"><circle r="18.5"/></clipPath><linearGradient id="shine"><stop stop-color="white" stop-opacity="0"/><stop offset=".55" stop-color="white" stop-opacity=".75"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient></defs>';
 s+=text(motto,98,116,9.1,'#fff1d6','stroke="#592440" stroke-width="2.5" paint-order="stroke"');
 s+='<g clip-path="url(#trayClip)"><g id="serving"><g transform="translate(322 240)">'+chinaRim+'</g>';
 for(let i=0;i<8;i++){
  const [x,y]=polar(i);
  s+='<g class="dish" transform="translate('+x+' '+y+')" stroke-linejoin="round"><g class="lace">'+lace+'<circle r="24.8" fill="#c22b56"/></g><circle r="24" cy="1.6" fill="#a36a69"/><circle r="24" fill="#fffbf4" stroke="#bd7a5a"/><circle r="20.4" fill="#fff7e9" stroke="#f0c175"/><g class="treat" stroke="#6a2b40" stroke-width="1.1" transform="scale(1.14)">'+dishes[i%4]+'</g><g class="cover">'+topper+'<g clip-path="url(#silverFace)"><path class="shine" d="M-9-22H9V22H-9Z" fill="url(#shine)"/></g></g></g>';
 }
 s+='<g id="glints">'+sparkleSet+'</g>';
 s+='</g><g id="choices"><g transform="translate(94 166)"><path d="M-52-9H52L47 0L52 9H-52L-47 0Z" fill="#9a3053"/><rect x="-44" y="-12" width="88" height="24" rx="5" fill="url(#candy)" stroke="#ffdb8a"/>'+text(labels[home.sel],-4,4,10.4,'#fff9df')+'<path d="M31 -4L37 0L31 4Z" fill="#fff1c2"/></g>';
 s+=text('0'+(home.sel+1)+'   /   04',94,198,9,'#fff1d6','letter-spacing="1"');
 s+='<g transform="translate(-172 -9)"><g fill="#ae3756" stroke="#ffce99"><circle cx="233" cy="204" r="9"/><circle cx="299" cy="204" r="9"/></g><path d="M235 200L231 204L235 208M297 200L301 204L297 208" fill="none" stroke="#fff6da" stroke-linecap="round" stroke-width="2"/>';
 return s+'</g></g></g><g id="serviceBell" transform="translate(290 192)">'+E.menuBell(home.folded)+'</g>';
}

function serve(home){
 const dx=offset(home);
 ui.querySelector('#serving').setAttribute('transform','translate('+dx+' '+dx*.72+')');
 ui.querySelector('#choices').setAttribute('opacity',1-(home.fold||0));
  const phase=position(home),s=home.spin;
 const age=s?home.t-s.at:home.t-(home.trayAt??home.t-40);
 const reveal=reduced.matches?1:ease(sat((age-(s?s.duration+4:14))/10));
 const active=!reduced.matches;
 const since=age-(s?s.duration+4:14);
 const pop=active?Math.sin(Math.PI*sat((since-4)/13)):0;
 const ring=active?sat((home.t-(home.bellAt??-100))/20):1;
 const wobble=Math.sin(ring*4*Math.PI)*11*(1-ring);
 ui.querySelector('#serviceBell').setAttribute('transform','translate(290 192) rotate('+wobble+')');
 const [gx,gy]=polar(1),flash=ui.querySelector('#glints');
 flash.setAttribute('opacity',pop);
 flash.setAttribute('transform','translate('+gx+' '+gy+') scale('+(0.74+sat((since-4)/13)*.58)+')');

 ui.querySelector('#serving circle[stroke-dasharray]').setAttribute('transform','rotate('+(-spacing*phase)+')');

 ui.querySelectorAll('.cover').forEach((el,i)=>{
  // Repeat only offscreen to preserve continuous motion through 04 -> 01.
  const logical=i+8*Math.round((phase-i)/8);
  const [x,y]=polar(1+logical-phase);
  el.parentNode.setAttribute('transform','translate('+x+' '+y+')');
  const h=logical===home.turn?reveal:!reduced.matches&&s&&logical===s.from?1-ease(sat(age/5)):0;
  const hovering=active&&E.pointer.inside&&Math.hypot(E.pointer.x-x-dx,E.pointer.y-y-dx*.72)<24;
  const lift=hovering&&!h&&!home.fold&&!home.dragTray?2:0;
  const ping=logical===home.turn?pop:0;
  const rim=el.parentNode.querySelector('.lace');
  rim.setAttribute('opacity',h);
  rim.setAttribute('transform','scale('+(.86+.14*h+.04*ping)+')');
  el.previousElementSibling.setAttribute('transform','translate(0 '+(-2*ping)+') rotate('+(-7*ping)+') scale('+(1.14+.14*ping)+')');
  const sweep=active?((home.t+240-i%4*10)%240)/31:1;
  const shine=el.querySelector('.shine');
  shine.setAttribute('transform','rotate(30) translate('+(-30+60*Math.min(1,sweep))+' 0)');
  el.setAttribute('transform','translate('+(-6*h)+' '+(-22*h-lift)+') rotate('+(-22*h+lift*2)+')');
  el.setAttribute('opacity',1-h*h);
 });
}

let cache='',logo;
function show(home,t,k){
 if(home.settings){ui.style.display='none';return}
 const full=E.SW,side=E.sideW,hot=E.pointer,press=home.phase==='press';
 const tag=[k,full,LANG,home.phase,home.sel,home.folded].join('/');
 if(cache!==tag){
 cache=tag;
 const center=side/2;
 let name=side?'<g transform="translate('+center+' 225)"><path d="M-46-7H46L41 0L46 7H-46L-41 0Z" fill="#bc2856" stroke="#55223f"/><rect x="-36" y="-9" width="72" height="16" rx="5" fill="#fff2d3" stroke="#a4405e"/>'+text(k.toUpperCase(),0,2.3,9,'#882344','letter-spacing="1"')+'</g>':'';
 let menu='';
 if(press){
 menu+=dessert();
 menu+=pill(254,5,60,17,false)+text('▶ '+({zh:'序章',ja:'序章',en:'Intro'})[LANG]+'  X',284,17,9,'#8a2850');
 LANGS.forEach((l,i)=>{const x=104+i*56,on=l===LANG;if(on)menu+='<path d="M'+(x-24)+' 219h48l-4 8 4 8h-48l4-8Z" fill="#ffe3bd" stroke="#db8d6c"/>';menu+=text(LANG_NAMES[l],x,230,9.2,on?'#842347':'#fff3dc')});
 menu+=text('◀',70,230,8,'#ffb6bd')+text('▶',250,230,8,'#ffb6bd');
 }else menu+=tray(home);
 ui.innerHTML='<svg width="100%" height="100%" viewBox="0 0 '+full+' 240" preserveAspectRatio="none" style="font-family:Trebuchet MS,Microsoft JhengHei,Meiryo,sans-serif"><defs><linearGradient id="candy" x2="0" y2="1"><stop stop-color="#ff97aa"/><stop offset=".48" stop-color="#f44371"/><stop offset="1" stop-color="#c51956"/></linearGradient><linearGradient id="beam"><stop stop-color="white" stop-opacity="0"/><stop offset=".5" stop-color="#fff8dc" stop-opacity=".7"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient></defs>'+name+'<g transform="translate('+side+' 0)"><g transform="'+(press?'translate(61 5) scale(.2475)':'translate(1 8) scale(.25)')+'" stroke-linecap="round" stroke-linejoin="round"><defs xmlns="http://www.w3.org/2000/svg"><linearGradient id="pink" x2="0" y2="1"><stop stop-color="#ff9a90" /><stop offset=".48" stop-color="#ff466e" /><stop offset="1" stop-color="#e31353" /></linearGradient><linearGradient id="honey" x2="0" y2="1"><stop stop-color="#fffad8" /><stop offset=".48" stop-color="#ffdb76" /><stop offset="1" stop-color="#ff9532" /></linearGradient><linearGradient id="bow" x2="0" y2="1"><stop stop-color="#ff607e" /><stop offset=".48" stop-color="#e83059" /><stop offset="1" stop-color="#a41242" /></linearGradient><radialGradient id="orb" cx=".28" cy=".22" r=".8"><stop stop-color="#95739d" /><stop offset=".58" stop-color="#4d345f" /><stop offset="1" stop-color="#291932" /></radialGradient></defs><g id="sweetMark"><g xmlns="http://www.w3.org/2000/svg" class="tails"><g transform=""><path d="M185 297L62 288L92 329L59 362L187 375L220 321Z" fill="url(#bow)" stroke="#301932" stroke-width="9" /><path d="M137 334L187 375L209 324Z" fill="#71183b" stroke="#301932" stroke-width="7" /><path d="M84 352L145 358" fill="none" stroke="#ffac80" stroke-width="3" /></g><g transform="translate(800 0) scale(-1 1)"><path d="M185 297L62 288L92 329L59 362L187 375L220 321Z" fill="url(#bow)" stroke="#301932" stroke-width="9" /><path d="M137 334L187 375L209 324Z" fill="#71183b" stroke="#301932" stroke-width="7" /><path d="M84 352L145 358" fill="none" stroke="#ffac80" stroke-width="3" /></g></g><g xmlns="http://www.w3.org/2000/svg" class="crown"><g transform="translate(104 73) rotate(-13)"><path d="M-46 -26L-18 -11L0 -43L17 -11L44 -25L32 18H-34Z" fill="url(#honey)" stroke="#301932" stroke-width="8" /><path d="M-31 28H30" fill="none" stroke="#301932" stroke-width="8" /><g transform="translate(0 0) scale(0.52)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#f22a56" stroke="#301932" stroke-width="0" /></g></g></g><g xmlns="http://www.w3.org/2000/svg" class="bomb"><path d="M427 58 Q457 34 485 60 T540 47" fill="none" stroke="#301932" stroke-width="17" /><path d="M427 58 Q457 34 485 60 T540 47" fill="none" stroke="#ffb84a" stroke-width="7" /><g transform="translate(540 44) rotate(12)"><path d="M0 -35L8 -13L32 -23L19 -4L41 9L13 11L10 33L-4 16L-30 30L-20 5L-37 -5L-10 -12Z" fill="url(#honey)" stroke="#301932" stroke-width="7" /><g transform="translate(0 0) scale(0.68)"><path d="M0 -26L6 -6L23 0L6 6L0 26L-6 6L-23 0L-6 -6Z" fill="white" stroke="#301932" stroke-width="0" /></g></g><path d="M299 125Q280 102 301 88Q290 63 318 59Q317 37 345 38Q352 15 377 26Q397 4 418 26Q444 14 454 41Q484 39 482 63Q509 71 493 97L474 127Z" fill="#fff5d8" stroke="#301932" stroke-width="8" /><path d="M322 66L338 78M349 44L359 61M379 32L382 50M416 32L413 52M449 47L441 61M476 68L460 77" fill="none" stroke="#ecaaa0" stroke-width="5" /><circle cx="399" cy="133" r="81" fill="url(#orb)" stroke="#301932" stroke-width="8" /><ellipse cx="354" cy="83" rx="14" ry="6" fill="#ffebcf" transform="rotate(-31 354 83)" /><g fill="#fff5d8"><rect x="371" y="78" width="11" height="22" rx="5" /><rect x="416" y="78" width="11" height="22" rx="5" /></g><path d="M391 96Q399 106 407 96" fill="none" stroke="#fff5d8" stroke-width="4" /><path d="M353 102L363 102M436 102H446" fill="none" stroke="#ff7391" stroke-width="7" /></g><g xmlns="http://www.w3.org/2000/svg" class="stars"><g transform="translate(246 64) scale(0.83)"><path d="M0 -26L6 -6L23 0L6 6L0 26L-6 6L-23 0L-6 -6Z" fill="#67e1cd" stroke="#301932" stroke-width="6" /></g><g transform="translate(691 70) scale(1.25)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#67e1cd" stroke="#301932" stroke-width="5" /></g><g transform="translate(758 70) scale(0.72)"><path d="M0 -26L6 -6L23 0L6 6L0 26L-6 6L-23 0L-6 -6Z" fill="#ffc658" stroke="#301932" stroke-width="6" /></g><g transform="translate(25 263) scale(0.68)"><path d="M0 -26L6 -6L23 0L6 6L0 26L-6 6L-23 0L-6 -6Z" fill="#ffdb79" stroke="#301932" stroke-width="6" /></g></g><g xmlns="http://www.w3.org/2000/svg" class="letters"><g transform="translate(0 12)" class="letter l0"><g transform="translate(64 118) rotate(-6 72 72)"><path d="M8 19L64 9M38 17V84M5 53H71M15 87H60V138H15ZM91 6V139H140V6M78 41H152M95 88H136" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="69" stroke-linejoin="round" /></g></g><g transform="translate(0 12)" class="letter l1"><g transform="translate(241 119) rotate(-5 69 68)"><path d="M14 59L5 106M49 43V107Q49 130 69 130H103Q119 130 120 105M130 49L146 84" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="74" stroke-linejoin="round" /><g transform="translate(84 30) rotate(18) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#301932" stroke="#301932" stroke-width="33.793103448275865" /></g></g></g><g transform="translate(0 12)" class="letter l2"><g transform="translate(427 118) rotate(3 72 68)"><path d="M4 42L3 69M33 10V74Q33 110 8 139M33 86L57 119M61 32L54 50M96 6Q90 37 73 67M91 31H150M111 33V141M111 70H145M111 107H145" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="66" stroke-linejoin="round" /></g></g><g transform="translate(0 12)" class="letter l3"><g transform="translate(594 128) rotate(5 75 66)"><path d="M4 7H41V42H10L7 80H42L38 125Q37 139 14 137M64 4H95V30H64ZM117 4H148V30H117ZM65 52H145V103H65ZM68 78H143M105 53V142M55 125H154" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="64" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l0"><g transform="translate(64 118) rotate(-6 72 72)"><path d="M8 19L64 9M38 17V84M5 53H71M15 87H60V138H15ZM91 6V139H140V6M78 41H152M95 88H136" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="69" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l1"><g transform="translate(241 119) rotate(-5 69 68)"><path d="M14 59L5 106M49 43V107Q49 130 69 130H103Q119 130 120 105M130 49L146 84" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="74" stroke-linejoin="round" /><g transform="translate(84 30) rotate(18) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#301932" stroke="#301932" stroke-width="33.793103448275865" /></g></g></g><g transform="translate(0 0)" class="letter l2"><g transform="translate(427 118) rotate(3 72 68)"><path d="M4 42L3 69M33 10V74Q33 110 8 139M33 86L57 119M61 32L54 50M96 6Q90 37 73 67M91 31H150M111 33V141M111 70H145M111 107H145" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="66" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l3"><g transform="translate(594 128) rotate(5 75 66)"><path d="M4 7H41V42H10L7 80H42L38 125Q37 139 14 137M64 4H95V30H64ZM117 4H148V30H117ZM65 52H145V103H65ZM68 78H143M105 53V142M55 125H154" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="64" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l0"><g transform="translate(64 118) rotate(-6 72 72)"><path d="M8 19L64 9M38 17V84M5 53H71M15 87H60V138H15ZM91 6V139H140V6M78 41H152M95 88H136" fill="none" stroke="#fff5d8" stroke-linecap="square" stroke-width="56" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l1"><g transform="translate(241 119) rotate(-5 69 68)"><path d="M14 59L5 106M49 43V107Q49 130 69 130H103Q119 130 120 105M130 49L146 84" fill="none" stroke="#fff5d8" stroke-linecap="square" stroke-width="61" stroke-linejoin="round" /><g transform="translate(84 30) rotate(18) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#fff5d8" stroke="#fff5d8" stroke-width="24.82758620689655" /></g></g></g><g transform="translate(0 0)" class="letter l2"><g transform="translate(427 118) rotate(3 72 68)"><path d="M4 42L3 69M33 10V74Q33 110 8 139M33 86L57 119M61 32L54 50M96 6Q90 37 73 67M91 31H150M111 33V141M111 70H145M111 107H145" fill="none" stroke="#fff5d8" stroke-linecap="square" stroke-width="53" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l3"><g transform="translate(594 128) rotate(5 75 66)"><path d="M4 7H41V42H10L7 80H42L38 125Q37 139 14 137M64 4H95V30H64ZM117 4H148V30H117ZM65 52H145V103H65ZM68 78H143M105 53V142M55 125H154" fill="none" stroke="#fff5d8" stroke-linecap="square" stroke-width="51" stroke-linejoin="round" /></g></g><g transform="translate(0 2)" class="letter l0"><g transform="translate(64 118) rotate(-6 72 72)"><path d="M8 19L64 9M38 17V84M5 53H71M15 87H60V138H15ZM91 6V139H140V6M78 41H152M95 88H136" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="40" stroke-linejoin="round" /></g></g><g transform="translate(0 2)" class="letter l1"><g transform="translate(241 119) rotate(-5 69 68)"><path d="M14 59L5 106M49 43V107Q49 130 69 130H103Q119 130 120 105M130 49L146 84" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="45" stroke-linejoin="round" /><g transform="translate(84 30) rotate(18) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#301932" stroke="#301932" stroke-width="13.793103448275863" /></g></g></g><g transform="translate(0 2)" class="letter l2"><g transform="translate(427 118) rotate(3 72 68)"><path d="M4 42L3 69M33 10V74Q33 110 8 139M33 86L57 119M61 32L54 50M96 6Q90 37 73 67M91 31H150M111 33V141M111 70H145M111 107H145" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="37" stroke-linejoin="round" /></g></g><g transform="translate(0 2)" class="letter l3"><g transform="translate(594 128) rotate(5 75 66)"><path d="M4 7H41V42H10L7 80H42L38 125Q37 139 14 137M64 4H95V30H64ZM117 4H148V30H117ZM65 52H145V103H65ZM68 78H143M105 53V142M55 125H154" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="35" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l0"><g transform="translate(64 118) rotate(-6 72 72)"><path d="M8 19L64 9M38 17V84M5 53H71M15 87H60V138H15ZM91 6V139H140V6M78 41H152M95 88H136" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="38" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l1"><g transform="translate(241 119) rotate(-5 69 68)"><path d="M14 59L5 106M49 43V107Q49 130 69 130H103Q119 130 120 105M130 49L146 84" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="43" stroke-linejoin="round" /><g transform="translate(84 30) rotate(18) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#301932" stroke="#301932" stroke-width="12.413793103448276" /></g></g></g><g transform="translate(0 0)" class="letter l2"><g transform="translate(427 118) rotate(3 72 68)"><path d="M4 42L3 69M33 10V74Q33 110 8 139M33 86L57 119M61 32L54 50M96 6Q90 37 73 67M91 31H150M111 33V141M111 70H145M111 107H145" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="35" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l3"><g transform="translate(594 128) rotate(5 75 66)"><path d="M4 7H41V42H10L7 80H42L38 125Q37 139 14 137M64 4H95V30H64ZM117 4H148V30H117ZM65 52H145V103H65ZM68 78H143M105 53V142M55 125H154" fill="none" stroke="#301932" stroke-linecap="square" stroke-width="33" stroke-linejoin="round" /></g></g><g transform="translate(0 6)" class="letter l0"><g transform="translate(64 118) rotate(-6 72 72)"><path d="M8 19L64 9M38 17V84M5 53H71M15 87H60V138H15ZM91 6V139H140V6M78 41H152M95 88H136" fill="none" stroke="#8e1843" stroke-linecap="square" stroke-width="21" stroke-linejoin="round" /></g></g><g transform="translate(0 6)" class="letter l1"><g transform="translate(241 119) rotate(-5 69 68)"><path d="M14 59L5 106M49 43V107Q49 130 69 130H103Q119 130 120 105M130 49L146 84" fill="none" stroke="#8e1843" stroke-linecap="square" stroke-width="26" stroke-linejoin="round" /><g transform="translate(84 30) rotate(18) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#8e1843" stroke="#8e1843" stroke-width="0.6896551724137931" /></g></g></g><g transform="translate(0 6)" class="letter l2"><g transform="translate(427 118) rotate(3 72 68)"><path d="M4 42L3 69M33 10V74Q33 110 8 139M33 86L57 119M61 32L54 50M96 6Q90 37 73 67M91 31H150M111 33V141M111 70H145M111 107H145" fill="none" stroke="#8e1843" stroke-linecap="square" stroke-width="18" stroke-linejoin="round" /></g></g><g transform="translate(0 6)" class="letter l3"><g transform="translate(594 128) rotate(5 75 66)"><path d="M4 7H41V42H10L7 80H42L38 125Q37 139 14 137M64 4H95V30H64ZM117 4H148V30H117ZM65 52H145V103H65ZM68 78H143M105 53V142M55 125H154" fill="none" stroke="#8e1843" stroke-linecap="square" stroke-width="16" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l0"><g transform="translate(64 118) rotate(-6 72 72)"><path d="M8 19L64 9M38 17V84M5 53H71M15 87H60V138H15ZM91 6V139H140V6M78 41H152M95 88H136" fill="none" stroke="url(#pink)" stroke-linecap="square" stroke-width="20" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l1"><g transform="translate(241 119) rotate(-5 69 68)"><path d="M14 59L5 106M49 43V107Q49 130 69 130H103Q119 130 120 105M130 49L146 84" fill="none" stroke="url(#pink)" stroke-linecap="square" stroke-width="25" stroke-linejoin="round" /><g transform="translate(84 30) rotate(18) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="url(#pink)" stroke="url(#pink)" stroke-width="0" /></g></g></g><g transform="translate(0 0)" class="letter l2"><g transform="translate(427 118) rotate(3 72 68)"><path d="M4 42L3 69M33 10V74Q33 110 8 139M33 86L57 119M61 32L54 50M96 6Q90 37 73 67M91 31H150M111 33V141M111 70H145M111 107H145" fill="none" stroke="url(#honey)" stroke-linecap="square" stroke-width="17" stroke-linejoin="round" /></g></g><g transform="translate(0 0)" class="letter l3"><g transform="translate(594 128) rotate(5 75 66)"><path d="M4 7H41V42H10L7 80H42L38 125Q37 139 14 137M64 4H95V30H64ZM117 4H148V30H117ZM65 52H145V103H65ZM68 78H143M105 53V142M55 125H154" fill="none" stroke="url(#honey)" stroke-linecap="square" stroke-width="15" stroke-linejoin="round" /></g></g></g><g xmlns="http://www.w3.org/2000/svg" class="ribbon"><path d="M139 287Q400 298 661 287L661 355Q400 382 139 355Z" fill="url(#bow)" stroke="#301932" stroke-width="10" /><path d="M149 296Q400 306 651 296M149 345Q400 371 651 345" fill="none" stroke="#ffaf83" stroke-width="3" /><g transform="translate(203.856 309) scale(.368) skewX(-5)"><g transform="translate(0 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M85 15Q63 -4 32 2Q4 8 4 36Q4 56 33 63L51 68Q64 73 52 80Q37 87 12 70L0 94Q23 112 58 105Q88 100 88 70Q88 49 56 41L39 36Q28 31 38 26Q52 21 73 36Z" /></g><g transform="translate(103 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M0 3H32L39 64L55 19H77L91 64L100 3H129L107 105H80L65 63L50 105H22Z" /></g><g transform="translate(246 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M3 3H83L79 28H34V43H70V64H34V81H82V105H3Z" /></g><g transform="translate(344 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M3 3H83L79 28H34V43H70V64H34V81H82V105H3Z" /></g><g transform="translate(442 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M0 3H96L91 30H63V105H31V30H0Z" /></g><g transform="translate(549 0)" /><g transform="translate(603 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M3 3H51Q86 3 86 30Q86 46 70 52Q92 56 92 76Q92 105 53 105H3ZM34 25V43H47Q58 43 58 34Q58 25 47 25ZM34 63V83H49Q61 83 61 73Q61 63 49 63Z" /></g><g transform="translate(710 0)"><circle cx="52" cy="55" r="51" fill="#fff5d8" /><g transform="translate(52 55) scale(1.45)"><path d="M0 17C-8 10 -24 1 -19 -11Q-13 -22 0 -11Q13 -22 19 -11C24 1 8 10 0 17Z" fill="#b21648" stroke="#301932" stroke-width="0" /></g></g><g transform="translate(826 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M0 105L7 3H37L60 50L84 3H113L120 105H89L87 55L68 91H51L33 55L31 105Z" /></g><g transform="translate(959 0)"><path fill="#fff5d8" fill-rule="evenodd" d="M3 3H51Q86 3 86 30Q86 46 70 52Q92 56 92 76Q92 105 53 105H3ZM34 25V43H47Q58 43 58 34Q58 25 47 25ZM34 63V83H49Q61 83 61 73Q61 63 49 63Z" /></g></g><g transform="translate(178 323) scale(0.57)"><path d="M0 -26L6 -6L23 0L6 6L0 26L-6 6L-23 0L-6 -6Z" fill="#fff5d8" stroke="#301932" stroke-width="0" /></g><g transform="translate(622 323) scale(0.57)"><path d="M0 -26L6 -6L23 0L6 6L0 26L-6 6L-23 0L-6 -6Z" fill="#fff5d8" stroke="#301932" stroke-width="0" /></g></g></g><mask id="shineMask" mask-type="alpha" style="mask-type:alpha"><use href="#sweetMark"/></mask><g mask="url(#shineMask)"><rect id="shine" x="-60" y="0" width="120" height="400" fill="url(#beam)"/></g></g>'+menu+'</g></svg>';
 logo=ui.querySelector('#sweetMark');
 }
 ui.style.display='block';
 if(press){
  const hover=hot.inside&&Math.hypot(hot.x-160,hot.y-160)<=38;
  const y=reduced.matches?0:hover?-2:Math.sin(t*Math.PI/75)*.85;
  ui.querySelector('#dessert').setAttribute('transform','translate(0 '+y+')');
 }
 if(!press)serve(home);
 const time=reduced.matches||!press?108:t;
 if(logo.last===time||(logo.last===86&&time>=86))return;logo.last=time;
 const clamp=x=>Math.max(0,Math.min(1,x)),pop=(start,d)=>{const q=clamp((time-start)/d)-1;return 1+2.5*q*q*q+1.5*q*q};
 function scale(selector,x,y,s,sy=s,dy=0){
   for(const node of logo.querySelectorAll(selector))node.setAttribute('transform','translate('+x+' '+(y+dy)+') scale('+s+' '+sy+') translate('+(-x)+' '+(-y)+')');
 }
 scale('.bomb',400,124,pop(0,24));
 for(let i=0;i<4;i++){let a=pop(9+i*4,19);scale('.l'+i,140+i*175,200,a,a,(1-a)*50)}
 scale('.crown',104,73,pop(17,20));scale('.stars',400,132,pop(26,20));
 scale('.ribbon',400,320,pop(29,21),pop(28,16));scale('.tails',400,320,pop(34,22),pop(34,16));
 const sweep=clamp((time-53)/32);
 ui.querySelector('#shine').setAttribute('transform','translate('+(-80+1110*sweep)+' 0) skewX(-20)');
 if(time>=86)logo.last=86;
}
E.sweetTitle=show;E.hideSweetTitle=()=>{ui.style.display='none'};
})();
