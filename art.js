// Original procedural illustrations used by the local demo catalog.
function paintWorld(canvas, seed, phase = 0) {
  const c = canvas.getContext('2d'), w = canvas.width, h = canvas.height;
  let state = (seed * 2654435761) >>> 0;
  function rand() { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return state / 4294967296; }
  const palettes = [
    ['#180d39','#7a3a9d','#f495a6','#f5b5bc','#3c2059','#201638'],
    ['#081b35','#12647b','#81e6d3','#cbfff0','#18566b','#102b44'],
    ['#29142e','#a74750','#ffbd75','#ffe8b5','#723c50','#351f39'],
    ['#100e36','#433caa','#b7a5ff','#e1d7ff','#413475','#201947'],
    ['#10263c','#397e91','#a6ebc5','#f8f2bf','#326b68','#193b48'],
    ['#241133','#8e286d','#ff8eb9','#ffd2d9','#66265e','#301c43']
  ];
  const p = palettes[(seed - 1) % palettes.length];
  const sky = c.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,p[0]); sky.addColorStop(.52,p[1]); sky.addColorStop(.76,p[2]); sky.addColorStop(1,p[4]);
  c.fillStyle=sky; c.fillRect(0,0,w,h);
  for(let i=0;i<190;i++){
    const x=rand()*w,y=rand()*h*.62,r=(.3+rand()*1.25)*w/1000;
    c.globalAlpha=.22+rand()*.65; c.fillStyle='#fff4ef'; c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
  const cx=w*(seed===1?.73:.32+rand()*.43),cy=h*(.27+rand()*.09),r=h*(seed===1?.31:.20+rand()*.13);
  const glow=c.createRadialGradient(cx,cy,r*.4,cx,cy,r*2.15);
  glow.addColorStop(0,p[3]+'aa');glow.addColorStop(1,p[2]+'00');
  c.fillStyle=glow;c.fillRect(0,0,w,h);
  c.save();c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.clip();
  const planet=c.createRadialGradient(cx-r*.4,cy-r*.7,r*.1,cx+r*.45,cy+r*.6,r*1.65);
  planet.addColorStop(0,p[3]);planet.addColorStop(.38,p[2]);planet.addColorStop(.72,p[1]);planet.addColorStop(1,p[0]);
  c.fillStyle=planet;c.fillRect(cx-r,cy-r,r*2,r*2);
  for(let i=0;i<65;i++){
    const y=cy-r+rand()*r*2;
    c.beginPath();c.moveTo(cx-r,y);
    c.bezierCurveTo(cx-r*.3,y-r*.2,cx+r*.5,y+r*.25,cx+r,y-r*.1);
    c.strokeStyle=i%2?p[3]:p[0];c.globalAlpha=.025+rand()*.09;c.lineWidth=r*(.008+rand()*.035);c.stroke();
  }
  c.restore();c.globalAlpha=1;
  if(seed%3!==0){
    c.save();c.translate(cx,cy);c.rotate(-.27);
    for(let i=0;i<7;i++){
      c.beginPath();c.ellipse(0,0,r*(1.38+i*.055),r*(.20+i*.018),0,0,Math.PI*2);
      c.strokeStyle=p[3];c.globalAlpha=.27+i*.035;c.lineWidth=w/1100;c.stroke();
    } c.restore();c.globalAlpha=1;
  }
  // Layered distant ridges.
  for(let layer=0;layer<5;layer++){
    const base=h*(.63+layer*.069), amp=h*(.10+layer*.018);
    const points=[];
    for(let j=0;j<=48;j++){
      const x=j*w/48;
      const y=base-amp*(.48*Math.sin(j*.33+seed*2+layer)+.28*Math.sin(j*.77+layer*2)+rand()*.25);
      points.push([x,y]);
    }
    c.beginPath();c.moveTo(0,h);points.forEach(v=>c.lineTo(v[0],v[1]));c.lineTo(w,h);c.closePath();
    const g=c.createLinearGradient(0,base-amp,0,h);
    g.addColorStop(0,[p[2],p[1],p[4],p[4],p[5]][layer]);g.addColorStop(1,p[5]);c.fillStyle=g;c.fill();
    c.beginPath();points.forEach((v,i)=>i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1]));
    c.strokeStyle=p[3];c.globalAlpha=.28-layer*.035;c.lineWidth=w/950;c.stroke();c.globalAlpha=1;
    if(layer===1 && seed%2===1){
      for(let j=0;j<38;j++){
        const x=w*(.40+rand()*.55),y=base-h*.018+rand()*h*.027,bw=w*(.004+rand()*.011),bh=h*(.018+rand()*.095);
        c.fillStyle=p[5];c.fillRect(x,y-bh,bw,bh);
        c.fillStyle=p[3];c.globalAlpha=.45;
        for(let k=0;k<4;k++)c.fillRect(x+bw*.24,y-bh+bh*(k+1)/6,bw*.45,h*.002);
        c.globalAlpha=1;
      }
    }
  }
  // Fine drifting particles give the playback a gentle sense of depth.
  for(let i=0;i<35;i++){
    const x=((rand()*w+phase*w*.025)%w+w)%w,y=rand()*h;
    c.globalAlpha=.18+rand()*.35;c.fillStyle=p[3];c.beginPath();c.arc(x,y,w*(.0005+rand()*.001),0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
}
