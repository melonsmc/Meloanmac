
(() => {
  const cursor=document.createElement('div'); cursor.className='trail'; document.body.appendChild(cursor);
  let x=-100,y=-100,visible=false,last=0;
  function move(e){
    const p=e.touches?e.touches[0]:e;
    x=p.clientX;y=p.clientY;visible=true;
    cursor.style.left=x+'px';cursor.style.top=y+'px';cursor.style.opacity='1';
    const now=performance.now();
    if(now-last>28){last=now;spawn(x,y)}
  }
  function spawn(x,y){
    const d=document.createElement('i');d.className='trail-dot';d.style.left=x+'px';d.style.top=y+'px';
    document.body.appendChild(d);setTimeout(()=>d.remove(),700);
  }
  function burst(x,y){
    const r=document.createElement('i');r.className='trail-ring';r.style.left=x+'px';r.style.top=y+'px';
    document.body.appendChild(r);setTimeout(()=>r.remove(),750);
    for(let i=0;i<7;i++){
      const a=Math.random()*Math.PI*2,dist=8+Math.random()*24;
      spawn(x+Math.cos(a)*dist,y+Math.sin(a)*dist);
    }
  }
  addEventListener('mousemove',move,{passive:true});
  addEventListener('touchmove',move,{passive:true});
  addEventListener('click',e=>burst(e.clientX,e.clientY));
  addEventListener('touchstart',e=>{const p=e.touches[0];burst(p.clientX,p.clientY)},{passive:true});
  addEventListener('mouseleave',()=>cursor.style.opacity='0');
})();
