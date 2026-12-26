(()=>{
  const hero=document.querySelector('.hero'),canvas=hero.querySelector('#avatar');
  const trigger=hero.querySelector('.hit'),human=hero.querySelector('.human'),hint=hero.querySelector('.hint span');
  const ctx=canvas.getContext('2d'),size=canvas.width;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)'),touch=matchMedia('(hover:none), (pointer:coarse)');
  const cyber=new Image();
  cyber.src='ahmed-cyber.png?v=3';
  function hintText(){hint.textContent=touch.matches?'Tap to reveal':'Hover over me'}
  hintText();touch.addEventListener('change',hintText);

  // Use the outside edges of both figures so hair, ears and armor stay interactive.
  function outline(){
    const mask=document.createElement('canvas'),side=320;
    mask.width=mask.height=side;
    const c=mask.getContext('2d',{willReadFrequently:true});
    c.drawImage(human,0,0,side,side);
    c.drawImage(cyber,0,0,side,side);
    const pixels=c.getImageData(0,0,side,side).data;
    const left=[],right=[],pct=v=>(v*100/side).toFixed(2)+'%';
    for(let row=0;row<side;row+=2){
      let min=side,max=-1;
      for(let y=row;y<row+2;y++)for(let x=0;x<side;x++){
        if(pixels[(side*y+x)*4+3]>48){min=Math.min(min,x);max=Math.max(max,x)}
      }
      if(max===-1)continue;
      const h=pct(left.length?row+1:Math.max(row-2,0));
      left.push(pct(min-3)+' '+h);right.push(pct(max+4)+' '+h);
    }
    if(left.length>2){
      left.push(left.at(-1).split(' ')[0]+' 100%');
      right.push(right.at(-1).split(' ')[0]+' 100%');
      trigger.style.clipPath='polygon('+left.concat(right.reverse()).join(',')+')';
    }
  }
  let x=size/2,y=390,r=0,dx=x,dy=y,dr=0,locked=false,ready=false,raf=0,prev=0;
  const full=size*.8;
  function paint(t){
    ctx.clearRect(0,0,size,size);
    if(r===full){ctx.drawImage(cyber,0,0,size,size);return}
    ctx.drawImage(human,0,0,size,size);
    if(r<1)return;
    const p=new Path2D(),amp=Math.min(1,r/70),clock=reduce.matches?0:t*.002;
    for(let i=0;i<=144;i++){
      const a=i*Math.PI/72;
      const q=r+amp*(4*Math.sin(4*a+clock)+2*Math.sin(9*a-1.6*clock)+Math.cos(23*a+clock));
      const u=x+q*Math.cos(a),v=y+q*Math.sin(a);
      if(!i)p.moveTo(u,v);else p.lineTo(u,v)
    }
    p.closePath();
    // Replace the silhouette inside the lens, including its transparent edge.
    ctx.save();ctx.clip(p);
    ctx.clearRect(0,0,size,size);ctx.drawImage(cyber,0,0,size,size);ctx.restore();
    ctx.save();ctx.globalCompositeOperation='source-atop';
    for(const [width,color] of [[24,'#8533fd30'],[11,'#a248ff65'],[5,'#c985ffcc'],[2.5,'#faf0ff']]){
      ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke(p)
    }
    for(let k=0;k<34;k++){
      const a=k*9.93+clock*.12,d=r-3-35*((k*3.456+.4*clock)%1);
      ctx.fillStyle='rgba(225,193,255,'+(.65+.35*Math.sin(k*14+clock*3))+')';
      ctx.fillRect(x+Math.cos(a)*d,y+Math.sin(a)*d,2+2*(k%2),3)
    }
    ctx.restore()
  }
  function loop(t){
    raf=0;
    const dt=Math.min(50,t-prev||17);prev=t;
    const f=reduce.matches?1:1-Math.exp(-dt/38);
    x+=(dx-x)*f;y+=(dy-y)*f;
    r+=(dr-r)*(reduce.matches?1:1-Math.exp(-dt/(dr===0?64:84)));
    if(Math.abs(r-dr)<.8)r=dr;
    if(Math.abs(x-dx)<.6)x=dx;
    if(Math.abs(y-dy)<.6)y=dy;
    paint(t);
    if(r!==dr||x!==dx||y!==dy)resume()
  }
  function resume(){if(ready&&!raf)raf=requestAnimationFrame(loop)}
  function point(e){
    if(locked||e.pointerType==='touch')return;
    const b=canvas.getBoundingClientRect();
    dx=(e.clientX-b.left)*size/b.width;dy=(e.clientY-b.top)*size/b.height;
    if(r<1){x=dx;y=dy}
    // Widen around the eyes and mouth so the full expression is readable.
    const distance=Math.hypot(dx-size/2,dy-431);
    dr=194+70*Math.max(0,1-distance/245);
    hero.classList.add('active');resume()
  }
  function leave(){if(!locked){dr=0;hero.classList.remove('active');resume()}}
  function setLock(v){
    locked=v;dx=dy=size/2;dr=v?full:0;
    trigger.setAttribute('aria-pressed',v);
    trigger.setAttribute('aria-label',v?'Return to Ahmed’s photo':'Reveal Ahmed’s cyber portrait');
    hero.classList.toggle('active',v);resume()
  }
  trigger.addEventListener('pointerenter',point);
  trigger.addEventListener('pointermove',point);
  trigger.addEventListener('pointerleave',leave);
  trigger.addEventListener('pointercancel',leave);
  trigger.addEventListener('click',()=>setLock(!locked));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&locked)setLock(false)});
  Promise.all([human.decode(),cyber.decode()]).then(()=>{
    try{outline()}catch(e){/* The CSS outline also works when opened from a local file. */}
    paint(0);human.style.opacity='0';ready=true;resume()
  }).catch(()=>{hero.querySelector('.hint').style.display='none';trigger.hidden=true});
})();
