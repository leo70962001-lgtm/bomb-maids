(()=>{
 const A=E.audio,original=A.playMusic,stop=A.stopMusic;
 const loops=new Set(['title','stage','boss','room','cafe']);
 const names=new Set([...loops,'lullaby','clear','fail','intro','commission']);
 const pending=new Map(),cache=new Map();
 // A script per score lets a local file:// game load audio without a web server.
 window.sweetMusicData=(name,frames,data)=>{
  const job=pending.get(name);
  if(!job)return;
  const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
  A.ctx.decodeAudioData(bytes.buffer).then(buffer=>{
   const duration=frames/32000;
   const excess=buffer.duration-duration;
   const offset=excess>.032?1105/32000:0;
   job.resolve({buffer,duration:Math.min(duration,buffer.duration-offset),offset});
  },job.reject);
 };
 function load(name){
  if(cache.has(name))return cache.get(name);
  const promise=new Promise((resolve,reject)=>{
   pending.set(name,{resolve,reject});
   const tag=document.createElement('script');
   tag.src='tools/sweet-bomb-11/music/audio/'+name+'.js';
   tag.onload=()=>tag.remove();
   tag.onerror=()=>{tag.remove();reject(new Error('Music unavailable: '+name))};
   document.head.append(tag);
  }).finally(()=>pending.delete(name));
  cache.set(name,promise);
  promise.catch(()=>cache.delete(name));
  return promise;
 }
 let tempo=1;
 Object.defineProperty(A,'tempoScale',{get:()=>tempo,set(value){
  tempo=value;
  if(A.track?.source&&['stage','boss'].includes(A.trackName))
   A.track.source.playbackRate.setTargetAtTime(value,A.ctx.currentTime,.07);
 }});
 A.stopMusic=()=>{
  const tr=A.track;
  if(tr?.source){
   const now=A.ctx.currentTime;
   tr.fade.gain.cancelScheduledValues(now);
   tr.fade.gain.setTargetAtTime(0,now,.03);
   tr.source.stop(now+.16);
  }
  stop();
 };
 A.playMusic=name=>{
  if(!names.has(name))return original(name);
  if(A.trackName===name&&A.track)return;
  A.stopMusic();
  if(!A.ctx){A.pendingTrack=name;return}
  const tr={loop:loops.has(name)};
  A.trackName=name;A.track=tr;
  load(name).then(({buffer,duration,offset})=>{
   if(A.track!==tr)return;
   const ctx=A.ctx,source=tr.source=ctx.createBufferSource(),fade=tr.fade=ctx.createGain();
   source.buffer=buffer;source.loop=tr.loop;source.loopStart=offset;source.loopEnd=offset+duration;
   source.playbackRate.value=['stage','boss'].includes(name)?tempo:1;
   source.connect(fade);fade.connect(A.musicBus);
   fade.gain.setValueAtTime(0,ctx.currentTime);
   fade.gain.linearRampToValueAtTime(1,ctx.currentTime+(tr.loop ? .085 : .015));
   source.onended=()=>{fade.disconnect();source.disconnect();if(A.track===tr)A.track=null};
   source.start(0,offset);
  }).catch(err=>{
   if(A.track!==tr)return;
   console.warn(err);A.stopMusic();original(name==='intro'?'room':name==='commission'?'cafe':name);
  });
 };
})();

// Sweet Bomb 18. Times in seconds, melodic cues in MIDI notes.
(()=>{
 const a=E.audio, legacy=a.sfx;
 const phrases={
  select:[79],confirm:[76,83],cancel:[72,67],item:[79,83,86,91],coin:[88,95],
  magic:[79,83,86,91,86,95],remote:[86,86],power:[72,76,79,84,88],freeze:[95,90,97,93],
  heal:[76,79,84],denied:[54,53],gacha:[67,72,76,79,84],rare:[84,88,91,95,96],
  start:[72,72,79],gift:[79,83,86,91,95],levelup:[72,76,79,84,79,84,88],
  buy:[84,91,88],love:[84,88,91,96,91,96],meh:[67,64,60],
  berryWin:[79,83,86],honeyWin:[71,74,79,83],yukinoWin:[86,83,91],yoruWin:[62,67,74],
  berryLoss:[77,74,69],honeyLoss:[81,77],yukinoLoss:[86,81,77],yoruLoss:[62,57]
 };
 const voices={blip:645,blipHi:845,blipSoft:565,blipLo:396};
 const last=new Map();
 let context,bus,seq=0,load=0,then=0;
 a.sfx=function(name,pan=0){
  const c=a.ctx;
  if(!c||!a.sound)return;
  if(context!==c){
   context=c;last.clear();load=then=0;
   bus=c.createDynamicsCompressor();
   bus.threshold.value=-15;bus.knee.value=8;bus.ratio.value=5;
   bus.attack.value=.004;bus.release.value=.14;bus.connect(a.sfxBus);
  }
  const now=c.currentTime, gap=now-(last.get(name)??-1);
  if(gap<(voices[name]?.055:name==='select'?.033:.024))return;
  last.set(name,now);
  load*=Math.exp((then-now)/.12);then=now;
  const trim=1/Math.sqrt(1+load*.36);
  load+=name==='boom'?2:1;
  const out=c.createStereoPanner();
  out.pan.value=Math.max(-.55,Math.min(.55,pan));out.connect(bus);
  const variant=[1,1.023,.986,1.012][seq++%4];
  function sound(f,end,d,v,delay=0,type='sine',attack=.004){
   const t=now+delay,g=c.createGain(),air=type==='air';
   const src=air?c.createBufferSource():c.createOscillator();
   let node=src;
   if(air){
    src.buffer=a.noiseBuf;node=c.createBiquadFilter();node.type='bandpass';node.Q.value=.72;src.connect(node);
   }else src.type=type;
   node.frequency.setValueAtTime(f,t);
   node.frequency.exponentialRampToValueAtTime(end,t+d*.72);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*trim,t+attack);
   g.gain.exponentialRampToValueAtTime(.0001,t+d);
   node.connect(g);g.connect(out);
   if(air)src.start(t,Math.random()*.24);else src.start(t);
   src.stop(t+d+.005);
  }
  const air=(f,end,d,v,t=0,atk=.003)=>sound(f,end,d,v,t,'air',atk);
  const tap=(f,v,t=0)=>{sound(f*variant,f*.61,.115,v,t,'triangle');air(2800,950,.054,v*.45,t)};
  const chime=(f,t,v,d)=>{
   sound(f,f,d,v,t);sound(f*2.008,f*2,d*.55,v*.28,t+.002);
   sound(f*3.93,f*3.92,d*.24,v*.088,t);
  };
  if(Object.hasOwn(phrases,name)){
   const notes=phrases[name],loss=name.endsWith('Loss'),cue=loss||name.endsWith('Win');
   const step=loss?.135:cue?.076:name==='coin'?.046:name==='start'?.118:.064;
   if(['select','confirm','cancel'].includes(name))tap(380,.077);
   if(name==='freeze'||name==='magic')air(1200,6800,.42,.091,0,.076);
   notes.forEach((n,i)=>{
    const f=440*2**((n-69)/12),t=i*step;
    if(name==='denied'||name==='meh'||loss)sound(f,f*.967,.32,.134,t,'triangle',.012);
    else chime(f,t,cue?.105:name==='select'?.086:.139,name==='select'?.146:i===notes.length-1?.38:.216);
   });
   return;
  }
  if(Object.hasOwn(voices,name)){
   const f=voices[name]*variant;
   sound(f,f*1.19,.063,name==='blipSoft'?.044:.063,0,'triangle');return;
  }
  switch(name){
   case 'plant':tap(242,.21);sound(480,235,.172,.12,.027);air(4400,2700,.21,.057,.055);break;
   case 'place':tap(161,.2);tap(306,.084,.051);break;
   case 'boom':
    air(2500,170,.29,.39);sound(156,43,.51,.38,0,'sine',.007);
    air(470,105,.65,.49,.022,.018);tap(117,.158,.081);air(3600,930,.23,.091,.129);break;
   case 'crumble': [474,318,206,169].forEach((f,i)=>tap(f,.12-i*.017,i*.047));air(1300,370,.31,.165);break;
   case 'sweep':air(600,4700,.22,.17,0,.054);air(3900,740,.26,.112,.097,.032);break;
   case 'hurt':sound(465,118,.335,.217,0,'triangle');air(1700,370,.207,.17);sound(313,97,.24,.11,.045);break;
   case 'kill':sound(550,1460,.104,.13);sound(1020,130,.205,.177,.062,'triangle');break;
   case 'kick':tap(183,.281);air(850,280,.125,.23);break;
   case 'slash':air(950,6700,.153,.21,0,.042);air(5100,530,.224,.222,.058);sound(1290,390,.144,.073,.064);break;
   case 'drop':sound(443,102,.175,.154,0,'triangle');tap(197,.158,.077);break;
   case 'missile':air(660,5200,.38,.19,0,.063);sound(1210,237,.4,.117);break;
   case 'tick':tap(1320,.073);break;
   case 'pat':sound(464,766,.105,.126);tap(280,.075,.025);break;
   case 'door':tap(258,.17);sound(178,340,.235,.097,.04,'triangle');tap(122,.166,.194);break;
   case 'train':air(3000,500,.217,.156);tap(180,.174,.073);break;
   case 'water':[774,613,462].forEach((f,i)=>sound(f,f*1.9,.137,.114,.078*i));air(3700,1240,.4,.067);break;
   case 'angry':sound(270,175,.183,.151,0,'triangle');sound(315,205,.215,.15,.127,'triangle');break;
   case 'punch':tap(132,.28);air(1250,220,.165,.294);sound(94,62,.24,.15);break;
   case 'shutter':air(4600,1400,.079,.212);tap(480,.114);tap(286,.163,.076);break;
   case 'pop':sound(361,1080,.109,.177);air(2260,610,.081,.118);break;
   default:out.disconnect();legacy(name);
  }
 };
})();
