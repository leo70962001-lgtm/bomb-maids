// Four MiniMax H3 cuts. Keep narration, timing and controls in the game engine.
(()=>{
const {E,SCENES:sc}=window,intro=sc.intro,home=sc.title;
const layer=document.getElementById('art'),movie=[];
function preload(){
 if(movie.length)return;
 for(let i=0;i<4;i++){
  const v=document.createElement('video');
  v.playsInline=true;v.muted=true;v.preload='auto';v.disablePictureInPicture=true;
  Object.assign(v.style,{position:'absolute',pointerEvents:'none',zIndex:1,display:'none',objectFit:'contain'});
  v.src='tools/sweet-bomb-11/city13/cut'+(i+1)+'.mp4';
  v.dataset.shot=i;
  movie.push(v);layer.appendChild(v);
 }
}
const start=intro.enter,step=intro.update,draw=intro.draw,shot=intro.shot;
intro.enter=function(arg){
 start.call(this);
 window.INTRO_LINES={
  zh:['下班的車廂裡，大家都盼著早點回家。','推開門，衣服堆成山。連坐下來喘口氣的地方都沒了。','「今晚的打掃交給我！」莓果揮起掃帚，迎戰灰塵怪。','終於可以好好歇一會了。下一盞燈下，還有人等著你。'],
  ja:['仕事帰りの電車。みんな、早く家に帰りたい。','扉を開けたら、洗濯物の山。座る場所もない。','「今夜のお掃除は任せて！」ベリーがほうきで立ち向かう。','やっとひと息。次の灯りの下でも、誰かがあなたを待っている。'],
  en:['On the evening train, everyone just wants to get home.','Laundry covers the sofa. There is nowhere left to sit.','“Leave it to me!” Berry sweeps the dust monsters away.','Time to rest. Across town, another light is waiting for you.']
 }[window.LANG];
 preload();this.replay=!!arg?.replay;
 movie.forEach(v=>{v.pause();v.currentTime=0;v.style.display='none';v.playbackRate=.94});
};
intro.exit=function(){for(const v of movie){v.pause();v.style.display='none'}};
intro.finish=function(){
 if(this.leaving)return;
 this.leaving=true;E.audio?.sfx?.('confirm');
 E.go(this.replay?sc.title:sc.select,{mode:'first'});
};
intro.update=function(){
 step.call(this);
 if(!this.leaving && this.shotT>=157 && this.chars>=window.INTRO_LINES[this.i].length)this.next();
};
intro.draw=function(){
 for(let i=0;i<movie.length;i++)if(i!==this.i && i!==this.prev?.i && movie[i].style.display!=='none'){
   movie[i].style.display='none';movie[i].pause();
 }
 draw.call(this);
};
intro.shot=function(i,t,L,W,alpha){
 const v=movie[i];
 if(v.style.display==='none'){
   v.style.display='block';v.play().catch(()=>{});
 }
 if(v.readyState<2||v.error||(v.paused&&!v.ended&&v.currentTime===0)){
   v.style.opacity=0;shot.call(this,i,t,L,W,alpha);return;
 }
 E.rect(L,0,W,E.H,'#141329');
 const h=178,w=Math.min(W,h*1.75);
 Object.assign(v.style,{width:(w/W*100)+'%',left:((W-w)/W*50)+'%',height:(h/E.H*100)+'%',top:(18/E.H*100)+'%',opacity:this.leaving?0:alpha});
};
document.addEventListener('visibilitychange',()=>{
 if(E.scene!==intro)return;
 const v=movie[intro.i];if(document.hidden)v.pause();else if(!v.ended)v.play().catch(()=>{});
});
const show=home.draw,update=home.update;
home.update=function(){
 if(this.phase==='press'&&(E.menuPressed('b')||(E.pointer.pressed&&E.pointer.x>=251&&E.pointer.y<26))){
   E.input.tapped=false;E.audio?.unlock?.();E.go(intro,{replay:true});return;
 }
 update.call(this);
};
})();
