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
  const glint=['...m...','...h...','..hhh..','mhhmhhm','..hhh..','...h...','...m...'];
  const stamp=(x,y,art)=>art.forEach((r,j)=>[...r].forEach((c,i)=>{if(pal[c]){p.fillStyle=pal[c];p.fillRect(x+i,y+j,1,1)}}));
  p.fillStyle='#985979';p.fillRect(0,0,128,128);
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   const a=i*32,b=j*32;
   p.fillStyle=(i+j)%2?'#a46180':'#9e5e7e';p.fillRect(a,b,32,32);
   p.fillStyle='#ef9db747';p.fillRect(a,b,2,2);
   if((i+j)%2===0)stamp(a+10,b+9,bunny);
   else if(j%2)stamp(a+13,b+12,glint);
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
 '....kkk',
 '...khhwk',
 '...khwpk',
 '...khwpk',
 '...khwpkkk',
 '.kkkhwwkhwkkk',
 'khwkhwwlhwkwhk',
 'khhpwwwlwwlwpkk',
 '.khwwwwwwwwwwpk',
 '..khwwwwwwwwppk',
 '...kpwwwwwwppk',
 '....kspppppsk',
 '....klllllllk',
 '...khhhhhhhppk',
 '...krrrmmrrrdk',
 '....kddggdddk',
 '.....kpppppk',
 '......kkkkk'
];
const ink={k:'#49223e',l:'#ad6484',h:'#ffffff',w:'#fffaf1',p:'#ffdfdc',s:'#df9db2',r:'#ff5881',d:'#bb204f',m:'#fff7ab',g:'#ffb537'};
// The wrist stays to the right. Lift the fingers together above the hairline.
const wrist=[
 '..............kk..kk',
 '.........kkkkkkkkkkk.',
 '......kkkhhhhkhhrdpk.',
 '....kkhhwwwwwphmgpk.',
 '...khwwwwwwwwwlkpphk',
 '..khwwwwwwwwwwlkhhwk',
 '..kpppwwwwwwwwlkhwpk',
];
const palms=[
 [...wrist,'..kllpwwwwwwwplkwppk','.khwwwwwwwwwpslkpsk','.kppplwwwwpsskkksk','..kllwwplppsk..kk','..khwwplkwpk','...kppskkssk','....kkk..kk'],
 [...wrist,'.khllpwwwwwwpplkwppk','khwwwwwwwwppslkkpsk','kppplwwplpssk..ksk','.kllwwplkwpk....k','.khwwpskkssk','..kkkk..kk']
];
E.patHand=(x,y,raised)=>{
 const rows=palms[+raised];
 rows.forEach((row,j)=>{
  for(let i=0;i<row.length;i++)if(ink[row[i]])E.rect(x+i,y+j,1,1,ink[row[i]]);
 });
};
function hand(x,y,left,hot,press){
 const sx=x>E.W-10?-1:1,sy=y>E.H-19?-1:1;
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
const heart=c=>path('M0 5C-10-1-4.6-7.2 0-3.6C4.6-7.2 10-1 0 5Z',c,'#a33458')+path('M-4-1Q-4-3-2-3','none','#fffdf0')+path('M1 3L3 1','none','#a73b5c55');
const icons=[
 box(-5,-5.6,10.4,11.6,1.6,'#da4265',ink)+box(-3,-4.6,7.4,9.2,1,'#fff3df')+path('M-6-3h2M-6 0h2M-6 3h2','none',ink)+at(.6,-.4,.51,heart('#fa527b'))+path('M1 3H3V6L2 5L1 6Z','#ffc338'),
 path('M1-5Q-4 1 5.8 2A5.7 5.7 0 1 1 1-5Z','#ffc053',ink)+path('M-2-4Q-5 0-2 3','none','#fff0a5')+path('M4-6L5-4L7-3L5-2L4 0L3-2L1-3L3-4Z','#f892ad',ink),
 box(-5.6,-5,8.8,11,1,'#ffc45e',ink)+path('M-4-4L1-5V6L-4 4Z','#be4863',ink)+dot(-.6,.7,.7,'#ffde73')+path('M1 0H6M3-3L6 0L3 3','none',ink),
 path('M-2-5Q0-2 2-5L5-4L6-1L3 0L2-1L5.6 4Q0 7-5.6 4L-2-1L-3 0L-6-1L-5-4Z','#f05f8c',ink)+path('M-1.6-4Q0-2 1.6-4L1.2 0H-1.2ZM-1.4 0H1.4L3 3Q0 5-3 3Z','#fff9ec')+dot(0,0,.9,'#ffc345'),
 Array.from({length:8},(_,i)=>'<g transform="rotate('+i*45+')">'+box(-1.1,-6.1,2.2,3,1,'#c598ed',ink)+'</g>').join('')+dot(0,0,4.9,ink)+dot(0,0,4.1,'#ba95ee')+dot(0,0,2.7,'#ffefc7')+dot(0,0,1.6,'#f3839e'),
 box(-4.5,-1.5,9,7,1,'#ffda8f',ink)+box(2,-5,2,4,.3,'#df697e',ink)+path('M-6.3-.5L0-6L6.3-.5L5 1L0-3L-5 1Z','#ec5268',ink)+box(-1.3,1,3,4.6,.8,'#834357')+box(-3.6,1,1.5,2,.2,'#7cc5de')+dot(.9,3,.4,'#ffde75')
];

const cache=new Map();
function svg(w,h,s){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w*4+'" height="'+h*4+'" viewBox="0 0 '+w+' '+h+'" style="font-family:Microsoft JhengHei,Meiryo,sans-serif" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>')}
function draw(id,key,x,y,w,h,render,visible=h){
 let r=cache.get(id);if(!r||key!==r.key){r={key,url:svg(w,h,render())};cache.set(id,r)}
 if(visible>0)E.art(id,r.url,x,y,w,visible,[0,h-visible,w,visible,w,h]);
}
const quietTabs=matchMedia('(prefers-reduced-motion: reduce)');
const medal=dot(0,.4,5.35,'#a44833')+dot(0,0,4.95,'#ffde73')+dot(0,0,3.95,'#dc711e')+dot(.2,.3,3.5,'#ffab20')+path('M0-3.4L1-1L3.2 0L1 1L0 3.4L-1 1L-3.2 0L-1-1Z','#fffad6')+dot(-2.8,-2.8,.9,'white');
const cap=(x,y,w,key,col)=>box(x,y+1,w,10,3,'#9b5165')+box(x,y,w,10,3,col)+txt(x+w/2,y+7.6,key,7.4);
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fitText=(s,x,y,width,size,color=ink)=>{
 const v=String(s),units=Array.from(v).reduce((sum,c)=>sum+(c.charCodeAt(0)>255?1:.62),0);
 return txt(x,y,escapeText(v),Math.min(size,width/Math.max(1,units)),color)
};
E.titleControls=coins=>{
 draw('menu-guide',LANG,0,225,320,15,()=>{
   const labels={zh:['選擇','決定','返回'],ja:['選択','決定','戻る'],en:['Move','OK','Back']}[LANG];
   let s='';
   for(let i=0;i<3;i++){
     const x=74+i*61;
     s+=cap(x,1.5,i?14:22,['◀ ▶','Z','X'][i],['#ffe2b4','#ffaec1','#d8cfff'][i])+txt(x+(i?30:38),10.5,labels[i],8.7,'#fff2df')
   }
   return s
 });
 if(coins)draw('menu-wallet',coins,250,5,65,18,()=>box(1,2,63,15,7,'#672e48')+box(1,1,63,14,7,'#fff1d6','#a63c5d')+at(10,8,.96,medal)+fitText(Number(coins).toLocaleString('en-US'),39,11.4,42,9.4));
};
const statIcons=[
 path('M1-2Q1-5 4-5','none',ink)+dot(0,1,4.8,ink)+dot(0,.5,4,'#53486a')+dot(-1.3,-.8,1.4,'#bfcbef')+dot(-1.5,-1,.8,'white')+path('M4-7L5-5L7-4L5-3L4-1L3-3L1-4L3-5Z','#ffa52b','#b03d3f'),
 path('M-1-6Q-1-3-4-1C-8 6 6 9 5 0L3-4L2-1Z','#fa5a45','#8e344b')+path('M0-2Q-5 4 0 4Q4 4 0-2Z','#ffdb63')+dot(0,3,1,'#fff9da'),
 path('M-5-4H0Q1 0 5 1L6 4H-5Z','#679cec',ink)+path('M-4 2H5M-2-2H1M-1 0H2','none','#fff8f0')+path('M-7-1H-4M-6 1H-4','none','#6c4686')
];
const foe=path('M-5 1V-5L-2-3H2L5-5V1Q5 5 0 5T-5 1Z','#73527c',ink)+dot(-2,0,1,'#ffeb98')+dot(2,0,1,'#ffeb98')+path('M-1 2H1','none','#fff');

E.orderHUD=(w,m,skill,cost)=>{
 const ready=m.sp>=cost,sp=Math.floor(m.sp),coins=w.stats.coins,foes=w.enemiesLeft();
 const total=w.stats.dustTotal,swept=w.stats.dustSwept,pct=total?Math.round(swept*100/total):100;
 const key=[LANG,sp,ready,cost,skill,m.bombs,m.fire,m.speedLv,coins,foes,pct].join('/');
 draw('order-board',key,243,50,74,112,()=>{
  const labels={zh:['金幣','怪物','打掃度'],ja:['コイン','残り','そうじ度'],en:['Coins','Foes','Clean']}[LANG];
  const rose='#ab2850';
  let a=box(0,0,74,112,0,'#f8d7c9');
  a+=box(1,1,72,27,6,ready?'#ac2351':'#5a395e');
  a+=txt(10,11,'SP',8.2,'#fff0af')+box(19,5,50,5.5,2.7,'#301e40');
  if(sp>0)a+=box(19,5,sp*.5,5.5,2.7,ready?'#ffce59':'#f985a8')+box(20,5.7,Math.max(0,sp*.5-2),1,1,'#fff4cb');
  a+=at(19+cost*.5,4,1,path('M-2-1H2L0 2Z','#fffce1')+path('M-2 9H2L0 6Z','#fffce1'));
  a+=fitText(skill,37,23,ready?53:65,9.2,'#fff7e7');
  if(ready)for(const x of [7,67])a+=at(x,19,1,path('M0-4L1-1L3 0L1 1L0 4L-1 1L-3 0L-1-1Z','#ffde82'));
  [m.bombs,m.fire,m.speedLv].forEach((v,i)=>{
    const x=1+i*24.5;
    a+=box(x,30,23,16,5,'#fff9ed','#cd8d80')+at(x+6.5,38,.86,statIcons[i])+fitText(v,x+16.5,41.5,10,9.6)
  });
  a+=box(1,48,72,31,6,'#fff8eb','#d4998c')+box(6,63,62,.6,.3,'#ecc7b8');
  [coins,foes].forEach((v,i)=>{
    const y=56+i*15;
    a+=at(9,y,.95,i?foe:medal)+fitText(labels[i],28,y+3,23,8.3)+fitText(v,55,y+3.3,29,9.6,i?rose:ink)
  });
  a+=box(1,81,72,30,6,'#fff8eb','#d4998c')+fitText(labels[2],23,94,39,9.2)+txt(56,94,pct+'%',9,rose);
  a+=box(6,99,62,6,3,'#e5d4d4','#b48891');
  if(pct)a+=box(6,99,62*pct/100,6,3,'#329d84')+box(7,100,Math.max(0,62*pct/100-2),1,1,'#92efd0');
  for(const x of [21.5,37,52.5])a+=box(x,99,.6,6,0,'#fff7ed');
  return a
 });
 const touch=E.input.lastDevice==='touch';
 draw('order-keys',LANG+touch+ready,243,186,74,51,()=>{
  const words={zh:['放炸彈','特技','暫停'],ja:['ボム','特技','ポーズ'],en:['Bomb','Skill','Pause']}[LANG];
  let a=box(0,0,74,51,0,'#37213f');
  words.forEach((s,i)=>{
   const y=4+i*16;
   if(i===1&&ready)a+=box(2,y-1,70,14,5,'#a52854');
   a+=cap(5,y,20,(touch?['A','B','Ⅱ']:['Z','X','Esc'])[i],['#ffbfbc','#ffdf88','#d5c6fb'][i])+txt(47,y+8.6,s,9,'#fff4de')
  });
  return a
 })
};
E.orderHeader=(id,title,secs)=>{
 draw('order-header',[LANG,id,title,secs].join('/'),0,0,240,15,()=>{
  const urgent=secs<=30;
  return box(0,0,240,15,0,'#39233f')+
   path('M2 1H33L30 7.5L33 14H2L5 7.5Z','#c13663')+
   fitText(id,18,11,23,9.6,'#fff1d7')+
   fitText(title,112,11.2,151,10.6,'#fff7e8')+
   box(191,1,47,13,6,urgent?'#ba204b':'#ffe7c2')+
   dot(199,7.5,4.6,urgent?'#fff4d9':'#ad4162')+
   path('M199 4.6V7.5L201 9','none',urgent?'#a22345':'#fffbe8')+
   txt(220,11,Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0'),10,urgent?'#fff6db':ink)
 })
};
E.orderHearts=(m,recharge)=>{
 const shield=m.maidKey==='honey';
 const fraction=shield?(m.shield>0?6:Math.floor(6*(1-Math.min(1,(m.shieldCD||0)/recharge)))):0;
 draw('order-hp',[m.hearts,m.maxHearts,shield,fraction].join('/'),243,34,74,16,()=>{
  const step=Math.min(11,(shield?57:70)/Math.max(1,m.maxHearts));
  let a=box(0,0,74,16,0,'#f8d7c9')+box(1,1,72,14,6,m.hearts<=1?'#ffb7bf':'#fff7ea','#cd8d80');
  for(let i=0;i<m.maxHearts;i++)a+=at(3+(i+.5)*step,8,step/12,heart(i<m.hearts?'#ee426c':'#f4d6de'));
  if(shield)a+=at(65,8,1,dot(0,0,5.8,'#713556')+dot(0,0,5,'#fff0cf')+dot(0,0,Math.max(0,fraction*.78),'#ff879d')+dot(-1.7,-1.8,1.2,'white'));
  return a
 })
};
E.orderRatio=(n,total)=>draw('order-ratio',n+'/'+total,243,162,74,15,()=>box(0,0,74,15,0,'#f8d7c9')+box(12,1,50,12,6,'#fff8ed')+txt(37,10.5,n+' / '+total,8.7,n===total?'#14604f':ink));
E.orderPause=(sel,title,labels)=>{
 draw('order-pause',LANG+sel,40,64,160,108,()=>{
  let s=box(4,10,152,96,13,'#351733')+box(4,7,152,96,13,'#fff3da','#7c304e')+box(7,10,146,90,11,'none','#d38c67');
  s+=path('M19 9H141L136 17L141 25H19L24 17Z','#872347')+box(33,4,94,22,6,'#bd2d57','#ffc779')+txt(80,19,title,11.4,'#fffbe4');
  for(const x of [26,134])s+=at(x,17,.68,heart('#ffd17a'));
  labels.forEach((v,i)=>{
   const y=31+21*i,on=sel===i;
   s+=box(21,y+1,118,18,8,'#d4a084')+box(21,y,118,18,8,on?'#aa2451':'#fffaf1',on?'#8d1c40':'#deaa90')+fitText(v,80,y+12.4,89,10,on?'#fffbea':ink);
   if(on)s+=at(32,y+9,.86,heart('#ffdc77'))+at(128,y+9,.86,heart('#ffdc77'))
  });
  return s
 })
};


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
 const meter=(x,y,len,val,c)=>box(x,y,len,5,2.5,'#f0dae0','#b47b8b')+box(x+.4,y+.4,(len-.8)*Math.max(0,Math.min(1,val)),4.2,2,c)+box(x+1,y+.9,Math.max(0,(len-2)*val),1,1,'#ffffff70')+[1,2,3].map(i=>box(x+len*i/4,y+.5,.6,4,.2,'#fffaf39c')).join('');
 for(let j=0;j<5;j++)if(j!==ai.lv)a+=at(p+10+j*11,11,.9,heart(j<=ai.lv?'#ff5178':'#f3d8df'));
 a+=meter(p+63,8.6,leftW-73,love.value,'#f66992');
 for(let j=0;j<2;j++){
 const x=p+5+j*(leftW-9)/2,y=25,sz=LANG==='en'?28:23;
 a+=txt(x+sz/2,y+3,label[j],LANG==='en'?7.7:9.3)+meter(x+sz,y-2.4,(leftW-9)/2-sz-4,(j?mood:energy).value,j?'#ffa74d':b.stamina<JOB_STAMINA?'#f95372':'#5fc794');
 }
 a+=box(q+ww*.065,4,ww*.4,12,6,'#623451')+fitText(week,q-ww*.12,13.8,ww*.36,9,'#a42f53')+fitText(world.hhmm,q+ww*.265,13.6,ww*.36,9.4,'#fff9e6');
 a+=path('M'+(right+3)+' 19h'+ww*.46+'l-3 6 3 6h-'+ww*.46+'l3-6Z','#c83b63')+txt(right+3+ww*.23,28.3,day,day.length>6?7.5:9,'#fff8dd');
 a+=fitText(S.coins,q+ww*.305,28.6,ww*.32,9.3);
 const weather=world.weather,storm=weather==='storm';
 let sky=dot(0,0,4,'#e58137')+dot(0,0,3.3,'#ffc13c')+dot(-1,-1,1,'#fffaba');
 for(let j=0;j<8;j++)sky+='<g transform="rotate('+j*45+')">'+box(-.6,-6.9,1.2,1.9,.55,'#e37926')+'</g>';
 if(!['sun','petal'].includes(weather)){
  sky=path('M-4 2C-8 2-7-3-4-3C-3-7 2-7 3-4C7-5 8 2 4 2Z',storm?'#766386':'#faffff',storm?'#433052':'#4679ad')+path('M-5 .1Q-1 1 5-.5L4 1.5H-4Z',storm?'#493964':'#a6daef');
 }
 if(weather==='rain')sky+=path('M-3 3l-1.5 3M1 3L-.5 6M5 3L3.5 6','none','#3783c6');
 if(weather==='snow')sky+=path('M-4 3v4M-6 5h4M2.7 3v4M.7 5h4M1 3.5L4.2 6.5M1 6.5L4.2 3.5','none','#408dba');
 if(storm)sky+=path('M0 0H3L1 3H3L-1 7V4H-3Z','#ffdf59','#a65e28');
 if(weather==='petal')sky+=Array.from({length:5},(_,i)=>'<g transform="translate(3 2) rotate('+i*72+')">'+dot(0,-2,1.8,'#f47499')+'</g>').join('')+dot(3,2,1,'#ffef8c');
 hud.sky=sky;
 return a;
 });
 const beat=wave%168;
 const radius=6+(beat<24?Math.sin(beat*Math.PI/24):0)+2*Math.max(pulse(level),pulse(love));
 draw('bond-heart','pink',left+p+10+Math.min(4,ai.lv)*11-radius,11-radius,radius*2,radius*2,()=>at(radius,radius,radius*.15,heart('#ff5178')));
 draw('weather-icon',world.weather,left+right+1,2+Math.sin(wave/42)*1.3,18,18,()=>at(9,9,1,hud.sky));
 draw('coin-icon','gold',left+q+3,19-4*pulse(coins),12,12,()=>at(6,6,1,medal));
 if(date.age<24)draw('day-flash','day',left+right+ww*.46-3,19-5*pulse(date),9,9,()=>at(4,4,.7,heart('#ff6584')));
 if(decor)return;
 const {chinaDefs,chinaRim}=E.plateSkin;
 const bell=E.roomButton;
 if(amount>0){
  const side=E.roomTraySize,size=side*amount*(2-amount);
  const id='room-dishes',key=LANG+hover;
  if(cache.get(id)?.key!==key){
   const labels={ja:['日記','休息','外出','衣装','設定','配置'],zh:['日記','休息','出門','衣櫃','系統','佈置'],en:['Diary','Rest','Go out','Closet','System','Decor']}[LANG];
   let svgBody=chinaDefs+at(side,side,side/202,chinaRim);
   for(let i=0;i<6;i++){
    const [x,y]=E.platePoint(i),on=i===hover;
    const dish=dot(0,1,17.4,'#ac7061')+dot(0,0,17.3,'#fffdf6')+dot(0,0,16,'#e2aa60')+dot(0,0,15.2,on?'#b52550':'url(#lid)')+dot(0,0,13.9,on?'#b52550':'#fff9ef')+at(0,-5,1.07,icons[i])+fitText(labels[i],0,9,25,8.2,on?'#fff6d8':ink);
    svgBody+=at(x-320+side,y-222+side,bell.r/17.4,dish);
   }
   cache.set(id,{key,url:svg(side,side,svgBody)});
  }
  E.art(id,cache.get(id).url,320-size,222-size,size,size,[0,0,side,side,side,side]);
 }
 // Include the outer half of the bell stroke in the common radius.
 draw(amount>0?'plate-bell-open':'plate-bell',LANG+closed,bell.x-18,bell.y-18,36,36,()=>chinaDefs+at(18,18,bell.r/24.75,E.menuBell(closed)));

};
})();
