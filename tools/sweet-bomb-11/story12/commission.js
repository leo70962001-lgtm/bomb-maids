(()=>{
const {E,SCENES:S}=window;
let seen=false;
S.commission={
 wide:true,
 enter(){
  this.pending=false;this.t=0;seen=true;
  E.audio.playMusic('commission');
  const v=this.clip=document.createElement('video');
  v.playsInline=true;v.muted=true;v.disablePictureInPicture=true;
  v.src='tools/sweet-bomb-11/story12/sweet-bomb-commission.mp4';
  Object.assign(v.style,{position:'absolute',left:'0',top:'0',height:'91.67%',width:'100%',objectFit:'contain',background:'#151128'});
  document.getElementById('art').append(v);
  v.onended=v.onerror=()=>this.finish();
  v.play().catch(()=>{if(this.clip!==v)return;v.muted=true;v.play().catch(()=>this.finish())});
 },
 finish(){if(this.pending||E.scene!==this)return;this.pending=true;E.go(S.play,{stage:0})},
 exit(){const v=this.clip;this.clip=null;v.onended=v.onerror=null;v.pause();v.remove()},
 update(){
   this.t++;
   if(this.t>12 && (E.pointer.pressed||E.menuPressed('start')||E.menuPressed('b')||E.menuPressed('a')))this.finish();
   if(this.t>60*19)this.finish()
 },
 draw(){
  const x=-E.sideW,w=E.W-x;
  E.rect(x,0,w,240,'#151128');E.rect(x,220,w,1,'#d3a16e');
  E.text('01  /  '+STAGES[0].title,x+8,225,{color:'#ffe6b1'});
  E.text(window.t('跳過 ▶▶'),E.W-7,225,{color:'#ffe6b1',align:'right'});
 }
};
E.startJob=i=>E.go(i===0&&!seen?S.commission:S.play,{stage:i});
})();
