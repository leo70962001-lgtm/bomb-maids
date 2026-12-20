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
