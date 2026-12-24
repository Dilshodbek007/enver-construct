// Orthographic projection. Dimensions are in metres, with Z pointing up.
type Point = [number, number, number];
type Paint = string | CanvasGradient;
type Palette = [Paint, Paint, Paint];
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (x: number, from: number, to: number) => {
  const t = clamp((x - from) / (to - from));
  return t * t * (3 - 2 * t);
};
const concrete: Palette = ['#c8c6bd','#74818a','#eeebe3'];
const dark: Palette = ['#405260','#202e38','#697781'];
const copper: Palette = ['#ff7932','#c8440a','#ffb368'];
const floors = 8;
const storey = 3.25;

export function drawSite(canvas: HTMLCanvasElement, step: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {width, height} = canvas;
  ctx.resetTransform();
  ctx.clearRect(0, 0, width, height);

  const foundation = ramp(step, 1.12, 1.94);
  const frame = ramp(step, 2, 3.15);
  const facade = ramp(step, 3.18, 4.18);
  const finish = ramp(step, 4.15, 4.95);
  const crane = ramp(step, 1.75, 2.14) * (1 - ramp(step, 3.6, 4.05));
  const angle = .64 + .28 * Math.sin(step * 1.22 - 1) + .36 * ramp(step, 4, 5.3);
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const pitch = .46 + .18 * foundation - .3 * frame;
  const rise = Math.sqrt(1 - pitch * pitch);
  const top = storey * floors * frame;
  const centre = (1 - foundation) * 12 + top * .45 + crane * 2;
  const scale = Math.min(width / 53, height / (42 + 14 * crane + 8 * (1-foundation) + frame * 5));
  ctx.setTransform(scale,0,0,scale,width/2,height/2 + centre*rise*scale);
  ctx.lineJoin = 'round';
  const project = ([x,y,z]: Point) => [x*cos + y*sin, (x*sin - y*cos)*pitch - z*rise] as const;
  function path(points: Point[], stroke: string, weight: number, fill?: Paint) {
    ctx!.beginPath();
    ctx!.moveTo(...project(points[0]));
    for(let i=1;i<points.length;i++) ctx!.lineTo(...project(points[i]));
    if (fill) {
      ctx!.closePath();
      ctx!.fillStyle = fill;
      ctx!.fill();
    }
    if (weight) {
      ctx!.strokeStyle = stroke;
      ctx!.lineWidth = weight;
      ctx!.stroke();
    }
  }
  const line = (a:Point,b:Point,color:string,w=.055) => path([a,b],color,w);
  const rect = (x:number,y:number,z:number,w:number,d:number):Point[] =>
    [[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z],[x,y,z]];
  function box(x:number,y:number,z:number,w:number,d:number,h:number,colors:Palette) {
    const a=rect(x,y,z,w,d), b=rect(x,y,z+h,w,d);
    for(let i=0;i<2;i++) path([a[i],a[i+1],b[i+1],b[i]],'#101d2660',.025,colors[i]);
    path(b,'#16232e44',.025,colors[2]);
  }
  // Survey grid and plot boundary.
  for(let i=-28;i<=28;i+=2) {
    const color = i%8 ? '#bceaff14' : '#bceaff32';
    line([i,-28,-1.1],[i,28,-1.1],color,.04);
    line([-28,i,-1.1],[28,i,-1.1],color,.04);
  }
  path(rect(-18,-14,-1,36,28),'#92bece',.07,'#172c3a');
  for(const x of [-18,18]) for(const y of [-14,14]) {
    line([x-1,y,-1],[x+1,y,-1],'#ffa064',.09);
    line([x,y-1,-1],[x,y+1,-1],'#ffa064',.09);
  }

  // Blueprint lines give way to the poured base and exposed reinforcement.
  if (foundation < 1) {
    ctx.globalAlpha = 1-foundation;
    const plan = '#a6d9ee';
    const traced = ramp(step,.15,1.05);
    for(let i=0;i<=floors;i++) {
      const z=storey*i;
      if (i > traced*floors + 1) continue;
      path(rect(-12,-8,z,24,16),i===floors?'#ff8549':plan,.072);
      path(rect(-12,-8,z-.28,24,16),'#a6d9ee99',.035);
      path(rect(-3,-2,z,6,4),'#ff8144',.065);
      for(let x=-12;x<=12;x+=6) for(let y=-8;y<=8;y+=4) {
        line([x,y,z],[x,y,Math.min(z+storey,floors*storey*traced)],'#cfebff95',.054);
      }
    }
    ctx.setLineDash([.24,.26]);
    for(const x of [-12,12]) for(const y of [-8,8])
      line([x,y,-2],[x,y,31],'#ff955b',.055);
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }
  if (foundation > 0) {
    box(-18,-14,-1.1,36,28,.36*foundation,dark);
    box(-13,-9,-.78,26,18,.78*foundation,concrete);
    if (finish > 0) {
      ctx.globalAlpha=finish;
      for(let x=-18;x<=18;x+=1.5) line([x,-14,-.73],[x,14,-.73],'#43515f',.035);
      for(let y=-14;y<14;y+=1.5) line([-18,y,-.73],[18,y,-.73],'#43515f',.035);
      path([[12,-8,-.73],[17,-4,-.73],[17,13,-.73],[-7,13,-.73],[-12,8,-.73]],'',0,'#03162466');
      ctx.globalAlpha=1;
    }
    if (frame < .07) {
      ctx.globalAlpha = foundation * (1-ramp(frame,0,.07));
      for(let x=-12.75;x<13;x+=.5) line([x,-9,0],[x,9,0],'#594741',.06);
      for(let y=-8.75;y<9;y+=.5) line([-13,y,0],[13,y,0],'#74513a',.055);
      for(let x=-12;x<=12;x+=6) for(let y=8;y>=-8;y-=4){
        box(x-.48,y-.48,0,.96,.96,.24,concrete);
        for(const dx of [-.25,.25]) for(const dy of [-.25,.25])
          line([x+dx,y+dy,.2],[x+dx,y+dy,1.55*foundation],'#b95522',.085);
        for(let z=.5; z<1.5*foundation; z+=.28) path(rect(x-.25,y-.25,z,.5,.5),'#d27a46',.06);
      }
      ctx.globalAlpha = 1;
    }
  }
  // The crane mast climbs with the structure. Jib and hook travel over the slab.
  if(crane>0) {
    ctx.globalAlpha = crane;
    const h = top + 8;
    const steel='#ff792e';
    const x=15, y=7;
    box(x-1.6,y-1.6,-.8,3.2,3.2,1.2,concrete);
    for(const dx of [-.65,.65]) for(const dy of [-.65,.65])
      line([x+dx,y+dy,0],[x+dx,y+dy,h],steel,.16);
    for(let z=0;z<h-1;z+=1.55) {
      path(rect(x-.65,y-.65,z,1.3,1.3),'#e75e14',.095);
      line([x-.65,y-.65,z],[x+.65,y-.65,z+1.55],steel,.12);
      line([x+.65,y-.65,z],[x+.65,y+.65,z+1.55],steel,.12);
    }
    box(x-1.5,y-1.3,h-1.4,3,2.6,.45,copper);
    box(x-1.55,y-1.35,h-.94,1.35,1.6,1.45,concrete);
    box(x-1.6,y-1.4,h-.52,1.45,1.7,.84,dark);
    const rotation = .31 + .22 * Math.sin(step*7);
    const jib = (d:number,z=0):Point => [x-d*Math.cos(rotation),y-d*Math.sin(rotation),h+z];
    line(jib(-6),jib(32),steel,.26);
    line(jib(-6,1),jib(32,1),steel,.14);
    for(let d=-6;d<32;d++) line(jib(d,Math.abs(d%2)),jib(d+1,Math.abs((d+1)%2)),'#ff9b4c',.12);
    path([jib(-6,1),jib(0,4.8),jib(28,1)],'#c3c6c9',.064);
    line(jib(0),jib(0,4.8),steel,.24);
    const [cx,cy]=jib(-5);
    box(cx-1,cy-.75,h-1.3,2,1.5,1.3,concrete);
    const reach = 21+4*Math.sin(step*12);
    const [hx,hy]=jib(reach);
    line(jib(reach),jib(reach,-4),'#ccd9e1',.07);
    box(hx-.26,hy-.24,h-4,.52,.48,.68,copper);
    ctx.globalAlpha=1;
  }
  // Storeys are assembled bottom up, followed by curtain wall panels.
  for(let i=0;i<floors;i++) {
    const built=clamp(frame*floors-i);
    if(!built) break;
    const z=i*storey;
    const h=storey*built;
    const clad=clamp(facade*floors-i);
    if(clad<1) {
      path(rect(-11.95,-7.95,z,23.9,15.9),'',0,'#21344395');
      for(let y=7.6;y>=-7.6;y-=7.6) {
        for(let x=-11.6;x<=11.6;x+=5.8) {
          if (x===0 && y===0) box(-3,-2,z,6,4,h,concrete);
          else box(x-.25,y-.25,z,.5,.5,h,concrete);
        }
      }
    }
    box(-12,-8,z+h-.28*built,24,16,.28*built,concrete);
    if(clad>0) {
      for(const side of [0,1]) {
        const count=side?12:18;
        const point=(u:number,v:number):Point => side?[12.03,-8+u,z+v]:[-12+u,-8.03,z+v];
        for(let k=0;k<count;k++) {
          const t=clamp(clad*2-k/count);
          if(!t) continue;
          const a=k*4/3, b=(k+1)*4/3;
          const sky = ctx.createLinearGradient(...project(point(a,0)),...project(point(a,h)));
          const lit = finish>.3 && (k*7+i*5+side)%13<4;
          sky.addColorStop(0,lit?'#a36539':side?'#153243':'#23516b');
          sky.addColorStop(1,lit?'#ffd08a':side?'#44738c':'#91bfce');
          path([point(a,0),point(b,0),point(b,h*t),point(a,h*t)],'#182c37',.085,sky);
          line(point(a,.05),point(a,h*t),k%3?'#a4b3bb':'#ece5cf',k%3 ? .04 : .14);
          line(point(a,h*t*.76),point(b,h*t*.76),'#25343f',.045);
          if(k%3===0 && i>0) {
            const depth = k%6===0 ? .39 : .24;
            const fin:Palette = k%6===0 ? ['#dda170','#ac6541','#efce9f'] : concrete;
            if (side) box(12,-8+a,z,depth,.16,h*t,fin);
            else box(-12+a,-8-depth,z,.16,depth,h*t,fin);
          }
        }
      }
      if(clad===1) box(-12.15,-8.15,z+h-.24,24.3,16.3,.24,concrete);
    } else if(built===1 && frame<1) {
      path([[-12,-8,z+h+.6],[12,-8,z+h+.6],[12,8,z+h+.6]],'#ff7428',.11);
      for(let x=-12;x<=12;x+=3) line([x,-8,z+h],[x,-8,z+h+.68],'#ff7428',.09);
    }
  }
  if(facade===1) {
    box(-11.9,-7.9,top,23.8,15.8,.15,dark);
    for(const y of [-8,7.8]) box(-12,y,top,24,.2,.58,concrete);
    for(const x of [-12,11.8]) box(x,-8,top,.2,16,.58,concrete);
    for(let x=-10;x<=10;x+=2) line([x,-7.8,top+.16],[x,7.8,top+.16],'#435564',.04);
  }
  if(finish>0) {
    box(-5,-2,top,9,5,finish*1.7,dark);
    for(let i=0;i<3;i++) box(-4+i*2.7,-1.5,top+finish*1.7,2.3,3.8,.36*finish,concrete);
    for(const x of [-3.7,3.5]) box(x,-10.7,0,.2,.2,3*finish,dark);
    for(const x of [-1.35,0,1.35]) line([x,-8.1,0],[x,-8.1,3*finish],'#f8e1b7',.12);
    box(-4,-11,3,8,3,.3*finish,copper);
    for(let i=0;i<4;i++) box(-4,-12+i*.6,-.75,8,2.8-i*.6,.19*(i+1)*finish,concrete);
    for(const [x,y] of [[-15,-10],[-10,-11],[-6,-11],[7,-11],[12,-11],[15,6],[15,1],[15,-4],[15,-9]]) {
      box(x-1.35,y-1.35,-.74,2.7,2.7,.48*finish,concrete);
      box(x-1.2,y-1.2,-.72+finish*.48,2.4,2.4,.09,['#345344','#264537','#486e4c']);
      line([x,y,-.3],[x,y,2*finish],'#866d52',.21);
      for(let j=0;j<3;j++) {
        const [u,v]=project([x+.52*Math.cos(j*3),y,finish*(2+j*.6)]);
        const r=1.14*finish;
        const shade = ctx.createRadialGradient(u-r*.5,v-r*.6,0,u,v,r);
        shade.addColorStop(0,'#acc186'); shade.addColorStop(1,'#275648');
        ctx.fillStyle=shade;
        ctx.beginPath(); ctx.arc(u,v,r,0,Math.PI*2); ctx.fill();
      }
    }
  }
}
