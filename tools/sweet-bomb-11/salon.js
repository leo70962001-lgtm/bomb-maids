(()=>{
const {E}=window,still=matchMedia('(prefers-reduced-motion: reduce)');
const rows=(x,y,pic,pal)=>pic.split('/').forEach((r,j)=>[...r].forEach((c,i)=>{if(pal[c])E.rect(x+i,y+j,1,1,pal[c])}));
const sparkle=(x,y,col)=>{E.rect(x-1,y,3,1,col);E.rect(x,y-2,1,5,col);E.rect(x,y,1,1,'#fffde5')};
let paper,pattern;
const scroll=new DOMMatrix();
E.paperGarden=(ctx,side,home)=>{
 const w=E.SW,x=side?0:-E.sideW,t=still.matches?0:E.frame;
 if(!paper){
  paper=document.createElement('canvas');paper.width=paper.height=128;
  const p=paper.getContext('2d');
  const pal={k:'#a45877',p:'#fda7c2',h:'#ffdbdf',b:'#e782a6',m:'#ffdb9c',e:'#954664'};
  const bunny=['..kk.....kk..','.khpk...khpk.','.khbk...khbk.','.khbk...khbk.','.khpkkkkkppk.','..khhhhhppk..','.khppppppppk.','khppppppppppk','khppepppepppk','kphhppkpphhpk','.kppppppppbk.','..kbbbbbbbk..','...kkkkkkk...'];
  const bow=['kk.....kk','kpk...kpk','khpkmkphk','kppmpmppk','kbpkmkpbk','.kk...kk.'];
  const stamp=(x,y,art)=>art.forEach((r,j)=>[...r].forEach((c,i)=>{if(pal[c]){p.fillStyle=pal[c];p.fillRect(x+i,y+j,1,1)}}));
  p.fillStyle='#985979';p.fillRect(0,0,128,128);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   const a=i*32,b=j*32;
   p.fillStyle=(i+j)%2?'#a46180':'#9e5e7e';p.fillRect(a,b,32,32);
   p.fillStyle='#ef9db747';p.fillRect(a,b,2,2);
   if((i+j)%2===0)stamp(a+10,b+9,bunny);
   else if(j%2)stamp(a+12,b+13,bow);
   else stamp(a+13,b+13,['.bb.bb.','bhppppb','bpppppb','.bpppb.','..bpb..','...b...']);
  }
 }
 // Align both panels in screen coordinates, filtering only the repeating paper.
 if(!pattern)pattern=ctx.createPattern(paper,'repeat');
 scroll.e=x+(t/17)%128;
 scroll.f=-(t/24%128);
 pattern.setTransform(scroll);
 ctx.save();
 ctx.imageSmoothingEnabled=true;
 ctx.imageSmoothingQuality='low';
 ctx.fillStyle=pattern;
 ctx.fillRect(x,0,w,240);
 ctx.restore();
 const g=ctx.createLinearGradient(0,0,0,240);
 g.addColorStop(0,'#ffb7c83a');g.addColorStop(.56,'#ae467416');g.addColorStop(1,home?'#351632c0':'#50203f59');
 E.rect(x,0,w,240,g);
 for(let i=0;i<19;i++){
  const a=(t+i*67)%203,xx=x+(i*139+31)%w,yy=218-(i*41+t/9)%158;
  if(a<36){
   const y=Math.floor(yy),f=yy-y,alpha=.72*Math.sin(a*Math.PI/36)*Math.min(1,(218-yy)/4,(yy-60)/4);
   ctx.save();
   for(let j=0;j<2;j++){
    ctx.globalAlpha=alpha*(j?f:1-f);
    sparkle(xx,y+j,i%3?'#ffd7a4':'#fcbacc');
   }
   ctx.restore();
  }
 }
};
E.trimRoom=(g,w,t)=>{
 const x=g.x0-4,y=g.wallY-4,h=g.floorY+g.h*16-y;
 E.rect(x+1,y+1,w+6,2,'#ac5e64');E.rect(x+2,y+1,w+4,1,'#ffde9a');
 for(let j=0;j<w;j+=6){E.rect(x+j+4,y+3,4,1,'#fff1cf');E.rect(x+j+5,y+4,2,1,'#ffd1ad')}
 for(const a of [x+1,x+w+5]){
  E.rect(a,y+2,2,h-1,'#c17163');E.rect(a,y+2,1,h-1,'#ffd495');
  for(const b of [y+2,y+h-1])rows(a-3,b-3,'..kkk../.khhhk./khppphk/khpmpbk/.kbpbk./..kkk..',{k:'#572d43',p:'#f46487',m:'#ffe682',h:'#ffdebe',b:'#bd3759'});
 }
 for(let i=0;i<5;i++){
  const a=still.matches?0:(t+37*i)%146;
  if(a>12&&a<38)sparkle(g.x0+7+(i*39)%(w-13),g.wallY+12-Math.floor(a/7),'#fff6bb');
 }
};
E.stageDust=(ctx,theme,x,y,w,h)=>{
 if(still.matches)return;
 const colors={classroom:'#ffdb86',garden:'#ffadbb',cafe:'#ffbb91',candy:'#fff3a6',snow:'#e1faff',jewel:'#9cf8f5',lab:'#9beaff',toy:'#ffd489'};
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 for(let i=0;i<18;i++){
  const t=E.frame+53*i,xx=x+(71*i+Math.floor(t/15))%w,yy=y+(37*i+Math.floor(t/(theme==='snow'?5:11)))%h;
  ctx.globalAlpha=.23+.18*Math.sin(t/31);const c=colors[theme]||'#fff2d3';
  if(theme==='garden'){E.rect(xx,yy,2,1,c);E.rect(xx+1,yy-1,2,1,c)}
  else if(t%97<16)sparkle(xx,yy,c);else E.rect(xx,yy,1,1,c);
 }
 ctx.restore();
};
E.fuseFleck=(x,y,b)=>{if(still.matches)return;const t=b.anim%12;
 E.rect(x-1,y,3,1,'#ffe28a');E.rect(x,y-1,1,3,'#fff8c8');
 E.rect(x+1+Math.floor(t/4),y-Math.floor(t/3),1,1,b.timer<40?'#ff6436':'#ffc153')};
E.embers=(x,y,f,k)=>{
 if(still.matches||f.t>23)return;
 const a=f.t;
 if(a<7){const r=2+a;for(const sx of [-1,1])for(const sy of [-1,1])E.rect(x+7+sx*r,y+7+sy*(r>>1),2,1,'#fffbc7')}
 if(a>8&&k%2===0)sparkle(x+4+(k*3)%9,y+13-Math.floor(a/2),'#ffd470');
};
// One fingertip anchor for pointing and cheek taps. Reflect at the canvas edges.
const gloveArt=[
 '....kkk.......',
 '...khhwk......',
 '...khwwk......',
 '...khwwkkk....',
 '...khwwlhwkk..',
 '.kkkhwwlwwlhk.',
 'khwkhwwswwlwkk',
 'khwwpwwwwwswpk',
 '.kpwwwwwwwwwpk',
 '..kpwwwwwwwwsk',
 '...kppwwwwwsk.',
 '....kssssssk..',
 '....kkkrrkkk..',
 '...khrkmkmrhk.',
 '...krdkmkdrdk.',
 '....kkkrdkkk..',
 '.......kk.....'
];
const ink={k:'#50213e',l:'#ac5876',h:'#ffffff',w:'#fff9ee',p:'#ffdbda',s:'#e89bb0',r:'#fa467a',d:'#bd2458',m:'#ffcb54'};
function hand(x,y,left,hot,press){
 const sx=x>E.W-10?-1:1,sy=y>E.H-18?-1:1;
 if(hot&&!still.matches&&!press)sparkle(x+sx*7,y+sy*(2+((E.frame>>4)&1)),'#ffd058');
 gloveArt.forEach((line,j)=>{
  if(press&&j===2)return;
  const d=j-(press&&j>2?1:0);
  for(let i=0;i<line.length;i++){
   const color=ink[line[i]];
   if(color)E.rect(x+(left?d:sx*(i-5)),y+(left?5-i:sy*d),1,1,color);
  }
 });
}
E.pointLeft=(x,y)=>hand(x,y,true,false,true);
E.glovePointer=(x,y,hot,press)=>hand(x,y,false,hot,press);
})();
(()=>{
const {E}=window;
const ink='#54283f';
const box=(x,y,w,h,r,c,b='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width=".7"/>';
const txt=(x,y,s,n=9,c=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" fill="'+c+'" text-anchor="middle" font-weight="800">'+s+'</text>';
const path=(d,c,b='none')=>'<path d="'+d+'" fill="'+c+'" stroke="'+b+'" stroke-width=".9"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const at=(x,y,z,s)=>'<g transform="translate('+x+' '+y+') scale('+z+')">'+s+'</g>';
const heart=c=>path('M0 4.8C-10-1-4-7 0-3C4-7 10-1 0 4.8Z',c,'#a73b5c')+dot(-2.4,-1.8,.95,'#fff4dd');
const icons=[
 box(-5,-5,10,11,1,'#f57991',ink)+box(-3,-4,7,8,1,'#fff8d5')+path('M-3-5V5M-6-2H-4M-6 2H-4','none',ink)+at(.6,0,.48,heart('#eb416a')),
 path('M3-5A5.5 5.5 0 1 0 6 2Q0 2 3-5Z','#ffcf64',ink)+path('M-4-6V-2M-6-4H-2','none','#7f6abd'),
 box(-5,-5,9,11,1,'#ed8463',ink)+path('M-3 5V-3H2V5','#823548')+path('M-1 0H6M3-3L6 0L3 3','none','#ffda6e'),
 path('M-2-5Q0-1 2-5L5-3L4 0L2-1L5 5Q0 7-5 5L-2-1L-4 0L-5-3Z','#ed729c',ink)+path('M-2 0H2M-4 4H4','none','#fff8da'),
 Array.from({length:6},(_,i)=>'<g transform="rotate('+i*60+')">'+dot(0,-3.4,2.5,'#9667ad')+dot(0,-3.4,1.7,'#e3abff')+'</g>').join('')+dot(0,0,2.3,'#ffe28f'),
 box(-4,-1,8,6,1,'#f8bf70',ink)+path('M-6 0L0-6L6 0Z','#e95171',ink)+box(-1.6,1,3.2,4,1,'#98515b')
];
const cache=new Map();
function svg(w,h,s){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*4+'" height="'+h*4+'" viewBox="0 0 '+w+' '+h+'" style="font-family:Microsoft JhengHei,Meiryo,sans-serif" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>')}
function draw(id,key,x,y,w,h,render,visible=h){
 let r=cache.get(id);if(!r||key!==r.key){r={key,url:svg(w,h,render())};cache.set(id,r)}
 if(visible>0)E.art(id,r.url,x,y,w,visible,[0,h-visible,w,visible,w,h]);
}
const quietTabs=matchMedia('(prefers-reduced-motion: reduce)');
let focusTab=-1,focusStart=0;
let hud;
function tween(prev,value,frames){
 if(!prev||quietTabs.matches)return {value,target:value,age:frames};
 const start=value!==prev.target?E.frame:prev.start;
 const from=value!==prev.target?prev.value:prev.from;
 if(start==null)return prev;
 const age=Math.min(frames,E.frame-start);
 return {start,from,target:value,value:from+(value-from)*(1-(1-age/frames)**3),age};
}
E.salonHUD=(k,b,ai,S,world,hover,decor,pw,amount=1,closed=false)=>{
 const left=-E.sideW,w=E.SW,p=pw+10,m=w-p,wide=w>360;
 E.rect(left,0,w,38,'#f4a4ae');
 const day=t('第 {n} 天',{n:S.day}),week=t(world.weekName);
 if(!hud||hud.k!==k||E.frame-hud.last>2)hud={k,born:E.frame};
 hud.last=E.frame;
 const values=[ai.t,b.stamina/100,b.mood/100,S.coins,S.day,ai.lv];
 hud.tracks=values.map((v,i)=>tween(hud.tracks?.[i],v,24));
 const [love,energy,mood,coins,date,level]=hud.tracks;
 const pulse=t=>Math.sin(Math.PI*t.age/24);
 const wave=quietTabs.matches?0:E.frame-hud.born;
 const leftW=Math.floor(m*.61),right=p+leftW,ww=m-leftW-4,q=right+ww/2;
 draw('ribbon-hud',[k,w,LANG,day,week,world.weather,world.hhmm,S.coins,ai.lv,love.value,energy.value,mood.value].join('/'),left,0,w,38,()=>{
 let a=box(1,1,w-2,36,4,'none','#a24b61')+box(3,2,pw+2,34,4,'none','#793547');
 for(let i=7;i<pw;i+=6)a+=dot(i,2,1.45,'#ffefd3');
 a+=box(p,3,leftW-3,33,10,'#a9526a')+box(p,2,leftW-3,32,10,'#fffaf0','#a45167');
 a+=box(right,3,m-leftW-4,33,11,'#a9526a')+box(right,2,m-leftW-4,32,11,'#fff3e0','#a45167');
 a+=box(p+5,17,leftW-13,.55,.2,'#f5c8bd')+dot(right+10,11,8,'#ffe2cb');
 const label=LANG==='en'?['Energy','Mood']:LANG==='ja'?['体力','気分']:['體力','心情'];
 const meter=(x,y,len,val,c)=>box(x,y,len,5,2.5,'#f0dae0','#b47b8b')+box(x+.4,y+.4,(len-.8)*Math.max(0,Math.min(1,val)),4.2,2,c)+box(x+1,y+.9,Math.max(0,(len-2)*val),1,1,'#ffffff70');
 for(let j=0;j<5;j++)if(j!==ai.lv)a+=at(p+10+j*11,11,.9,heart(j<=ai.lv?'#ff5178':'#f3d8df'));
 a+=meter(p+63,8.6,leftW-73,love.value,'#f66992');
 for(let j=0;j<2;j++){
 const x=p+5+j*(leftW-9)/2,y=25,sz=LANG==='en'?28:23;
 a+=txt(x+sz/2,y+3,label[j],LANG==='en'?7.7:9.3)+meter(x+sz,y-2.4,(leftW-9)/2-sz-4,(j?mood:energy).value,j?'#ffa74d':b.stamina<JOB_STAMINA?'#f95372':'#5fc794');
 }
 a+=txt(q-ww*.12,14,week,9,'#bd335e')+txt(q+ww*.26,14,world.hhmm,9.6);
 a+=path('M'+(right+3)+' 19h'+ww*.46+'l-3 6 3 6h-'+ww*.46+'l3-6Z','#c83b63')+txt(right+3+ww*.23,28.3,day,day.length>6?7.5:9,'#fff8dd');
 a+=txt(q+ww*.305,28.6,S.coins,String(S.coins).length>5?7:9);
 const wx=right+10;let sky=dot(0,0,3.6,'#ffb328');
 for(let j=0;j<8;j++)sky+='<g transform="rotate('+j*45+')">'+box(-.6,-6,1.2,1.6,.5,'#eb9540')+'</g>';
 if(!['sun','petal'].includes(world.weather))sky=dot(-2.8,0,2.8,'#8ab7df')+dot(0,-2,3.6,'#8ab7df')+dot(3,0,2.8,'#8ab7df')+box(-3,0,6,3,1,'#8ab7df');
 if(world.weather==='rain')sky+=path('M-3 4l-1 2M1 4L0 6M5 4L4 6','none','#4a92cd');
 if(world.weather==='snow')sky+=dot(-3,5,1,'#80acce')+dot(2,5,1,'#80acce');
 if(world.weather==='storm')sky+=path('M0 1H3L0 7V4H-2Z','#f4a323');
 if(world.weather==='petal')sky+=at(3,2,.48,heart('#ff8493'));
 hud.sky=sky;
 return a+at(p-7,29,1.1,path('M0 0Q-11-9-9 1Q-9 8 0 2Q10 8 9 0Q10-8 0 0Z','#df3762','#863452')+dot(0,1,2.6,'#ffdb72'));
 });
 const beat=wave%168;
 const radius=6+(beat<24?Math.sin(beat*Math.PI/24):0)+2*Math.max(pulse(level),pulse(love));
 draw('bond-heart','pink',left+p+10+Math.min(4,ai.lv)*11-radius,11-radius,radius*2,radius*2,()=>at(radius,radius,radius*.15,heart('#ff5178')));
 draw('weather-icon',world.weather,left+right+1,2+Math.sin(wave/42)*1.3,18,18,()=>at(9,9,1,hud.sky));
 draw('coin-icon','gold',left+q+3,19-4*pulse(coins),12,12,()=>dot(6,6.4,5,'#c77737')+dot(6,6,4,'#ffcc48')+path('M6 4v4','none','#fff3b8'));
 if(date.age<24)draw('day-flash','day',left+right+ww*.46-3,19-5*pulse(date),9,9,()=>at(4,4,.7,heart('#ff6584')));
 if(decor)return;
 const shown=Math.round(39*amount);
 if(shown!==39)hover=-1;
 draw('ribbon-actions',LANG+hover,0,38,320,39,()=>{
 const labels={ja:['日記','休息','外出','衣装','設定','配置'],zh:['日記','休息','出門','衣櫃','系統','佈置'],en:['Diary','Rest','Go out','Closet','System','Decor']}[LANG];
 let a='';
 for(let i=0;i<6;i++){
 const x=2+i*53,on=i===hover,col=['#ffe1df','#deedff','#fff0cf','#ffe1ef','#ebe3ff','#dcf7e6'][i];
 const cx=x+25;
 a+=dot(cx,20.5,18,'#713451')+dot(cx,19,18,on?'#ffca70':'#fff9e8')+dot(cx,19,16.5,'#e6a469')+dot(cx,19,15.8,on?'#c83462':col);
 if(!on)a+=at(cx,13,.96,icons[i]);
 a+=txt(cx,27,labels[i],LANG==='en'?7.1:8.3,on?'#fff9e3':ink);
 }
 return a;
 },shown);
 draw('fold-tabs',LANG+closed,269,38+shown,50,17,()=>{
  const label=(closed?{zh:'展開',ja:'開く',en:'Show'}:{zh:'收起',ja:'閉じる',en:'Hide'})[LANG];
  return path('M2 1H48L44 11Q42 15 36 15H14Q8 15 6 11Z','#8c304f','#662040')+path('M2 0H48L44 10Q42 14 36 14H14Q8 14 6 10Z','#fff1ce','#d36b80')+txt(28,10,label,8,'#862849')+path(closed?'M9 5L13 9L17 5':'M9 9L13 5L17 9','none','#b32e52');
 });
 if(hover!==focusTab){focusTab=hover;focusStart=E.frame}
 if(hover>=0&&hover<6&&Number.isInteger(hover)){
  const u=quietTabs.matches?1:Math.min(1,(E.frame-focusStart)/10);
  const lift=Math.sin(Math.PI*u);
  draw('tab-icon',hover,19+53*hover,43-2*lift,16,16,()=>at(8,8,.94,icons[hover]));
  draw('tab-heart','gold',35+53*hover,39-2*lift,10,10,()=>at(5,5,.62,heart('#ffcc62')));
 }
};
})();
