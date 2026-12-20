(()=>{
 const {E}=window,base=E.panel,bar=E.bar;
 E.panel=function(x,y,w,h,fill,edge,o){
  if(w>=40&&h>=16){
   const ink=o?.outline||'#241429';
   const plate=(dx,dy,width,height,c,r)=>{
    E.rect(dx+r,dy,width-2*r,height,c);
    E.rect(dx+1,dy+1,width-2,height-2,c);
    E.rect(dx,dy+r,width,height-2*r,c);
   };
   plate(x,y,w,h,ink,3);
   plate(x+1,y+1,w-2,h-2,edge||'#c08a72',2);
   plate(x+2,y+2,w-4,h-4,fill||'#372841',1);
   E.rect(x+4,y+1,w-8,1,o?.shine||'#f9c998');
  }else base(x,y,w,h,fill,edge,o);
  if(w<17||h<10)return;
  E.rect(x+2,y+h-3,w-4,1,'rgba(42,24,52,.15)');
  E.rect(x+2,y+2,w-4,1,'rgba(255,246,202,.32)');
  if(w>48&&h>23)for(const dx of [x+1,x+w-3])for(const dy of [y+1,y+h-3])E.rect(dx,dy,2,2,'#ffd78d');
 };
 E.bar=function(x,y,w,h,t,col,back){
  bar(x,y,w,h,t,col,back);
  const n=Math.round(Math.max(0,Math.min(t,1))*(w-2));
  if(h>4&&n>1){E.rect(x+1,y+1,n,1,'rgba(255,247,188,.48)');E.rect(x+n,y+1,1,h-2,'#fff0ba')}
  if(w>32)for(let i=1;i<4;i++)E.rect(x+Math.floor(w*i/4),y+1,1,h-2,'rgba(21,16,40,.28)');
 };
 const cast=new Image();cast.src='tools/maid-face-07/clean.png';
 E.recruit=function(t,L,W){
  const ctx=E.ctx,cx=L+Math.floor(W/2),top=18;
  E.rect(L,0,W,240,'#141a34');
  for(let j=0;j<12;j++)E.rect(L,top+j*15,W,15,['#171c37','#1d2343','#26294a','#303454','#42395b','#534267','#644965','#745263','#95605d','#593949','#372d47','#25223d'][j]);
  for(let i=0;i<22;i++){const h=20+(i*53)%42;E.rect(L+i*22,158-h,21,h,'#2c2843');for(let j=0;j<3;j++)E.rect(L+i*22+3+6*j,164-h,3,6,(i+j)%3?'#b57760':'#ffdb85')}
  const y=24+Math.round(Math.max(0,1-t/24)**2*-55);
  E.panel(cx-71,y,142,25,'#692e49','#c98763',{shine:'#ffe6a4'});
  E.text('MAID WANTED',cx,y+6,{color:'#fff0bc',align:'center'});
  for(let i=0;i<4;i++){
   const k=t-14-i*14;if(k<0)continue;
   const x=cx+(i-1.5)*Math.min(92,Math.floor(W/4)),j=Math.round(x),rest=Math.round(Math.sin(k*.062)*1.3);
   const yp=Math.round(79+Math.max(0,1-k/27)**2*117-Math.sin(Math.min(1,k/27)*Math.PI)*14);
   E.panel(j-36,yp-14,72,104,['#f7c5bb','#ffdda5','#b4dfe0','#ceb8dd'][i],'#e9ae70',{shine:'#ffefd3'});
   E.rect(j-24,yp+71,48,3,'#b08b97');
   const happy=k>36&&k<98;
   if(cast.naturalWidth)ctx.drawImage(cast,i*40+2,(happy?[1,1,2,2][i]:0)*40,36,40,j-36,yp-6+rest,72,80);
   else ctx.drawImage(E.spr.maids[['berry','honey','yukino','yoru'][i]].down[0],j-24,yp-8,48,72);
   E.rect(j-12,yp+80,24,1,'#a7636f');ctx.drawImage(E.spr.fx.heart,j-3,yp+77)
  }
 };
})();
