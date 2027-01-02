// JET with the ITER-like wall · centimetres, +z up. Angles run counterclockwise from +x seen from above.
// Octant n is centred on (n - 1) × 45 degrees. Source ids refer to data.js. "Read off" means read off a
// published figure. Everything without a source id is an illustrative drawing choice.
(function(root) {
  const D={
    // Drawn separatrix. No figure with axes was found, so the shape is fitted inside the first wall.
    plasma:{R:288,a:93,Z0:25,kU:1.61,kL:1.4167,dU:.25,dL:.19,z0:.6,zx:1.2,legs:[[[263,-133],[251,-147],[243,-160]],[[263,-133],[269,-149],[272,-163]]],w:7},
    // First wall, S5 figure, +-3 cm.
    wall:[[266,199],[240,194],[218,181],[207,161],[198,135],[193,124],[189,90],[184,40],[185,0],[189,-30],[196,-62],[208,-93],[219,-122]],
    wallOut:[[328,-111],[350,-87],[372,-45],[384,-10],[388,30],[384,70],[374,105],[363,134],[337,166],[312,186],[300,189],[280,197],[266,199]],
    // Vessel skins, S5 figure, +-5 to 8 cm. The lower corners are eased outwards within that band to clear the coils.
    skinIn:[[262,216],[294,211],[321,198],[360,168],[389,133],[407,100],[415,70],[418,40],[418,0],[405,-70],[380,-133],[330,-193],[262,-217],[205,-202],[177,-156],[167,-90],[166,0],[166,41],[171,96],[182,145],[198,180],[223,202]],
    skinOut:[[262,232],[294,229],[331,211],[368,182],[399,153],[419,123],[434,96],[444,60],[448,30],[446,-10],[438,-60],[418,-112],[390,-160],[334,-214],[262,-235],[198,-219],[166,-162],[156,-90],[155,0],[155,45],[156,92],[163,135],[177,174],[200,206],[229,226]],
    // Winding centreline: shape S3 drawing (+-3 cm), radial position S1 figure (+-10 cm). Lower half mirrors the upper.
    tf:{n:32,first:5.625,dr:18.7,wIn:26,wOut:33.8,half:[[129,0],[129,72],[129,144],[132,173],[144,205],[167,236],[195,254],[223,262],[270,263],[330,250],[386,215],[428,170],[456,124],[470,79],[476,37],[477,0]]},
    core:{n:8,first:22.5,H:590,yoke:140,Ro:750,Ri:600,rc:50,w:130},
    p1:{R:87,dr:36,z:[30,83,137,190,244],h:46}, // S1 figure: ten segments
    pf:[['P2',209,381,50,43],['P3',394,296,35,56],['P4',524,122,33,87]], // S1 figure and S3 mean radii
    div:[['D1',197,219,-181,-145],['D2',231,263,-199,-183],['D3',270,295,-198,-182],['D4',321,347,-171,-138]], // S5 figure
    port:{hy:23,hz:36,hzo:60,t:3,face:547,ft:4,gasket:.6,fy:37,fz:74},
    bolt:{r:1.2,len:14,head:2,af:4.2}
  };
  function build(THREE, paint) {
    const DEG=Math.PI/180, V=(x,y,z)=>new THREE.Vector3(x,y,z);
    const root3=new THREE.Group(), pieces=[];
    const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
    const unit=(deg)=>V(Math.cos(deg*DEG),Math.sin(deg*DEG),0);
    const shift=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
    const spin=(deg,x=0,z=0)=>new THREE.Matrix4().makeRotationZ(deg*DEG).setPosition(unit(deg).multiplyScalar(x).setZ(z));
    // The cutaway opens octants 5, 6 and 7.
    const zone=(deg)=>{const q=((deg%360)+360)%360;return q>157.5&&q<292.5};

    // ---------- Solids. Every builder returns position and normal only, with outward winding ----------
    function geometry(pos,idx){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      g.setIndex(idx);g.computeVertexNormals();return g;
    }
    function merge(list){
      const pos=[],nor=[],idx=[];
      for(const g of list){
        const p=g.attributes.position,n=g.attributes.normal,base=pos.length/3;
        for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i))}
        if(g.index)for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));
        else for(let i=0;i<p.count;i++)idx.push(base+i);
        g.dispose();
      }
      const out=new THREE.BufferGeometry();
      out.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
      out.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
      out.setIndex(idx);out.computeBoundingBox();out.computeBoundingSphere();return out;
    }
    const box=(x0,x1,y0,y1,z0,z1)=>{const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0).translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);g.deleteAttribute('uv');return g};
    const drum=(r,len,seg=32)=>{const g=new THREE.CylinderGeometry(r,r,len,seg);g.deleteAttribute('uv');return g};
    const area=(p)=>p.reduce((s,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return s+x*v-u*y},0)/2;
    const ccw=(p)=>area(p)<0?[...p].reverse():p;
    // A polygon in the R,Z plane turned about the axis. Open turns get flat end caps.
    function arc(poly,start=0,length=360,steps=Math.max(1,Math.ceil(length/3))){
      const p=ccw(poly),n=p.length,pos=[],idx=[];
      const put=([r,z],deg)=>pos.push(r*Math.cos(deg*DEG),r*Math.sin(deg*DEG),z);
      for(let j=0;j<n;j++){
        const base=pos.length/3;
        for(let k=0;k<=steps;k++){
          const deg=start+length*k/steps,b=base+2*k;put(p[j],deg);put(p[(j+1)%n],deg);
          if(k<steps)idx.push(b,b+2,b+1,b+1,b+2,b+3);
        }
      }
      if(length<360)for(const end of [0,1]){
        const base=pos.length/3;p.forEach(q=>put(q,start+length*end));
        for(const [a,b,c] of THREE.ShapeUtils.triangulateShape(p.map(q=>new THREE.Vector2(...q)),[]))
          idx.push(base+a,base+(end?c:b),base+(end?b:c));
      }
      return geometry(pos,idx);
    }
    const rect=(r0,r1,z0,z1,b=0)=>b?[[r0+b,z0],[r1-b,z0],[r1,z0+b],[r1,z1-b],[r1-b,z1],[r0+b,z1],[r0,z1-b],[r0,z0+b]]:[[r0,z0],[r1,z0],[r1,z1],[r0,z1]];
    // Curves: a Catmull-Rom line through the points, resampled evenly.
    function smooth(points,n,closed){
      const c=new THREE.CatmullRomCurve3(points.map(([x,y])=>V(x,y,0)),closed,'centripetal');
      return c.getSpacedPoints(n).slice(0,closed?n:n+1).map(p=>[p.x,p.y]);
    }
    // Move a line sideways, to its right when positive.
    function offset(line,d,closed){
      const n=line.length;
      return line.map(([x,y],i)=>{
        const a=line[closed?(i+n-1)%n:Math.max(0,i-1)],b=line[closed?(i+1)%n:Math.min(n-1,i+1)];
        const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [x+d*(b[1]-a[1])/l,y-d*(b[0]-a[0])/l];
      });
    }
    // Smooth revolved plate between two matching lines, `front` and `back`.
    function plate(f,b,start,length,steps=Math.max(1,Math.ceil(length/3))){
      const list=[],n=f.length;
      const skin=(line,flip)=>{
        const pos=[],idx=[];
        for(let k=0;k<=steps;k++){const a=(start+length*k/steps)*DEG;for(const [r,z] of line)pos.push(r*Math.cos(a),r*Math.sin(a),z)}
        for(let k=0;k<steps;k++)for(let j=0;j<n-1;j++){const q=k*n+j;flip?idx.push(q,q+1,q+n,q+1,q+n+1,q+n):idx.push(q,q+n,q+1,q+1,q+n,q+n+1)}
        return geometry(pos,idx);
      };
      const turn=area([...f,...[...b].reverse()])>0; // front runs counterclockwise around the section
      list.push(skin(f,!turn),skin(b,turn));
      for(const j of [0,n-1]){
        const pos=[],idx=[],first=(j===0)===turn;
        for(let k=0;k<=steps;k++){const a=(start+length*k/steps)*DEG;for(const [r,z] of [b[j],f[j]])pos.push(r*Math.cos(a),r*Math.sin(a),z)}
        for(let k=0;k<steps;k++){const q=2*k;first?idx.push(q,q+2,q+1,q+1,q+2,q+3):idx.push(q,q+1,q+2,q+1,q+3,q+2)}
        list.push(geometry(pos,idx));
      }
      for(const end of [0,1]){
        const a=(start+length*end)*DEG,pos=[],idx=[];
        for(let j=0;j<n;j++)for(const [r,z] of [f[j],b[j]])pos.push(r*Math.cos(a),r*Math.sin(a),z);
        for(let j=0;j<n-1;j++){const q=2*j;(end===1)===turn?idx.push(q,q+1,q+2,q+1,q+3,q+2):idx.push(q,q+2,q+1,q+1,q+2,q+3)}
        list.push(geometry(pos,idx));
      }
      return merge(list);
    }
    // A closed double skin with openings. `holes` are {t:[from,to] degrees, s:[from,to] indices}.
    function shell(inner,outer,angles,holes){
      const n=inner.length,m=angles.length-1,list=[];
      const hollow=(k,j)=>{const a=(angles[k]+angles[k+1])/2;return holes.some(h=>a>h.t[0]&&a<h.t[1]&&j>=h.s[0]&&j<h.s[1])};
      const at=(line,k,j)=>{const [r,z]=line[(j+n)%n],a=angles[k]*DEG;return [r*Math.cos(a),r*Math.sin(a),z]};
      for(const [line,flip] of [[outer,false],[inner,true]]){
        const pos=[],idx=[];
        for(let k=0;k<=m;k++)for(let j=0;j<=n;j++)pos.push(...at(line,k,j));
        for(let k=0;k<m;k++)for(let j=0;j<n;j++){
          if(hollow(k,j))continue;
          const q=k*(n+1)+j,w=n+1;flip?idx.push(q,q+1,q+w,q+1,q+w+1,q+w):idx.push(q,q+w,q+1,q+1,q+w,q+w+1);
        }
        list.push(geometry(pos,idx));
      }
      const pos=[],idx=[],quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      for(let k=0;k<m;k++)for(let j=0;j<n;j++){
        if(hollow(k,j))continue;
        const solid=(a,b)=>a>=0&&a<m&&!hollow(a,(b+n)%n);
        if(!solid(k-1,j))quad(at(inner,k,j),at(outer,k,j),at(outer,k,j+1),at(inner,k,j+1));
        if(!solid(k+1,j))quad(at(outer,k+1,j),at(inner,k+1,j),at(inner,k+1,j+1),at(outer,k+1,j+1));
        if(!solid(k,j-1))quad(at(outer,k,j),at(inner,k,j),at(inner,k+1,j),at(outer,k+1,j));
        if(!solid(k,j+1))quad(at(inner,k,j+1),at(outer,k,j+1),at(outer,k+1,j+1),at(inner,k+1,j+1));
      }
      list.push(geometry(pos,idx));return merge(list);
    }
    // A closed loop in the R,Z plane with thickness across it. y0 and y1 give the two side faces at each radius.
    function hoop(line,d0,d1,y0,y1){
      const inside=offset(line,d0,true),outside=offset(line,d1,true),n=line.length,list=[];
      const strip=(p,q)=>{const pos=[],idx=[];for(let i=0;i<=n;i++)pos.push(...p(i%n),...q(i%n));for(let i=0;i<n;i++){const b=2*i;idx.push(b,b+1,b+2,b+1,b+3,b+2)}list.push(geometry(pos,idx))};
      const pt=(l,y)=>(i)=>{const [r,z]=l[i];return [r,y(r),z]};
      strip(pt(outside,y0),pt(outside,y1));strip(pt(inside,y1),pt(inside,y0));
      strip(pt(inside,y0),pt(outside,y0));strip(pt(outside,y1),pt(inside,y1));
      return merge(list);
    }
    // A rectangular duct along +x. Sections are [x, half width, half height] of the bore; t is the wall.
    function duct(sections,t){
      const pos=[],idx=[],quad=(a,b,c,d)=>{const q=pos.length/3;pos.push(...a,...b,...c,...d);idx.push(q,q+1,q+2,q,q+2,q+3)};
      const corner=([x,y,z],k,w)=>{const [a,b]=[[-1,-1],[1,-1],[1,1],[-1,1]][k%4];return [x,a*(y+w),b*(z+w)]};
      for(let k=0;k<4;k++){
        for(let i=0;i<sections.length-1;i++){
          const s=sections[i],e=sections[i+1];
          quad(corner(s,k,t),corner(s,k+1,t),corner(e,k+1,t),corner(e,k,t));
          quad(corner(s,k+1,0),corner(s,k,0),corner(e,k,0),corner(e,k+1,0));
        }
        const s=sections[0],e=sections[sections.length-1];
        quad(corner(s,k,0),corner(s,k+1,0),corner(s,k+1,t),corner(s,k,t));
        quad(corner(e,k+1,0),corner(e,k,0),corner(e,k,t),corner(e,k+1,t));
      }
      const g=geometry(pos,idx),p=g.attributes.position; // outward check: flip once if the volume is negative
      let vol=0;const a=V(),b=V(),c=V();
      for(let i=0;i<idx.length;i+=3){a.fromBufferAttribute(p,idx[i]);b.fromBufferAttribute(p,idx[i+1]);c.fromBufferAttribute(p,idx[i+2]);vol+=a.dot(b.cross(c))}
      if(vol<0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals()}
      return g;
    }
    // A flat rectangular flange facing +x, with an optional opening and round holes.
    function flange(x,t,hy,hz,open,holes){
      const sh=new THREE.Shape([[-hy,-hz],[hy,-hz],[hy,hz],[-hy,hz]].map(p=>new THREE.Vector2(...p)));
      if(open)sh.holes.push(new THREE.Path([[-open[0],-open[1]],[-open[0],open[1]],[open[0],open[1]],[open[0],-open[1]]].map(p=>new THREE.Vector2(...p))));
      for(const [y,z,r] of holes||[]){const h=new THREE.Path();h.absarc(y,z,r,0,2*Math.PI,true);sh.holes.push(h)}
      const g=new THREE.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:8});g.deleteAttribute('uv');
      return g.applyMatrix4(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)).setPosition(x,0,0));
    }
    // A straight bar between two points, `w` wide and `h` high.
    function bar(p,q,w,h){
      const a=V(...p),b=V(...q),x=b.clone().sub(a),len=x.length();x.normalize();
      const y=V(0,0,1).cross(x);if(y.lengthSq()<1e-6)y.set(-p[1],p[0],0);y.normalize();
      return box(0,len,-w/2,w/2,-h/2,h/2).applyMatrix4(new THREE.Matrix4().makeBasis(x,y,x.clone().cross(y)).setPosition(a));
    }

    // ---------- Pieces ----------
    function piece(part,label,deg,o={}){
      const parent=new THREE.Group();parent.rotation.z=deg*DEG;root3.add(parent);
      const g=new THREE.Group();
      Object.assign(g.userData,{part,label,apart:V(o.dx||0,o.dy||0,o.dz||0),detach:V(o.out||0,0,o.lift||0),front:!!o.front,best:!!o.best});
      parent.add(g);pieces.push(g);return g;
    }
    function tag(pc,m,sub,o={}){m.userData.sub=sub;m.userData.ex=V(...(o.ex||[0,0,0]));if(o.mode)m.userData.mode=o.mode;pc.add(m);return m}
    const add=(pc,g,tone,sub,o)=>tag(pc,paint(g,tone,{part:pc.userData.part}),sub,o);
    const inst=(pc,g,tone,at,sub,o)=>tag(pc,paint.instanced(g,tone,at,{part:pc.userData.part}),sub,o);
    // A full ring whose near part disappears in the cutaway.
    function parted(pc,poly,tone,sub,o={}){
      add(pc,arc(poly,-67.5,225),tone,sub,{...o,mode:'back'});add(pc,arc(poly,157.5,135),tone,sub,{...o,mode:'front'});
    }
    const partedAt=(pc,g,tone,angles,sub)=>{for(const front of [false,true]){const list=angles.filter(a=>zone(a)===front);if(list.length)inst(pc,g,tone,list.map(a=>spin(a)),sub,{mode:front?'front':'back'})}};

    // ---------- Plasma. The same section as the glow, MachinePlasma.dshape(D.plasma) in config.js: keep them equal ----------
    {
      const {R,a,Z0,kU,kL,dU,dL,z0,zx,legs,w}=D.plasma,g0=Math.sqrt(1-z0*z0),s0=-z0/g0,U0=zx-z0,c=(-g0-s0*U0)/(U0*U0);
      const half=(t,up)=>up||t<z0?Math.sqrt(Math.max(0,1-t*t)):g0+s0*(t-z0)+c*(t-z0)**2;
      const at=(t,up,side)=>{const A=Math.asin(up?dU:dL)*t,g=half(t,up);return [R+a*(side*g*Math.cos(A)-t*Math.sin(A)),Z0+(up?1:-1)*a*(up?kU:kL)*t]};
      const up=seq(29,i=>Math.sin(i/28*Math.PI/2)),low=seq(29,i=>zx*i/28);
      const outer=[...[...up].reverse().map(t=>at(t,true,1)),...low.slice(1).map(t=>at(t,false,1))];
      const inner=[...[...low].reverse().slice(1).map(t=>at(t,false,-1)),...up.slice(1,-1).map(t=>at(t,true,-1))];
      D.plasma.line=[...outer,...inner];
      const pc=piece('plasma','Confined volume',0,{lift:40});
      const line=[...D.plasma.line].reverse(),n=line.length,steps=144,pos=[],idx=[];
      for(let k=0;k<=steps;k++)for(const [r,z] of line){const q=2*Math.PI*k/steps;pos.push(r*Math.cos(q),r*Math.sin(q),z)}
      for(let k=0;k<steps;k++)for(let j=0;j<n;j++){const p=k*n+j,q=k*n+(j+1)%n;idx.push(p,p+n,q,q,p+n,q+n)}
      const tubes=legs.map(l=>arc([...offset(l,w,false),...offset(l,-w,false).reverse()],0,360,144));
      add(pc,merge([geometry(pos,idx),...tubes]),'plasma','Plasma boundary');
    }

    // ---------- Iron core ----------
    {
      const C=D.core,tan=Math.tan(22.5*DEG);
      const col=piece('core','Centre column',0,{lift:60});
      add(col,arc(rect(0,C.rc-1,-C.H,C.H,3),0,360,72),'iron','Centre column');
      const half=(r)=>Math.min(C.w/2,r*tan-1),rk=(C.w/2+1)/tan;
      // Yoke arm: a wedge near the axis, then a straight beam.
      const plan=new THREE.Shape([[C.rc+1,-half(C.rc+1)],[rk,-C.w/2],[C.Ro,-C.w/2],[C.Ro,C.w/2],[rk,C.w/2],[C.rc+1,half(C.rc+1)]].map(p=>new THREE.Vector2(...p)));
      const arm=(z)=>{const g=new THREE.ExtrudeGeometry(plan,{depth:C.yoke,bevelEnabled:false});g.deleteAttribute('uv');return g.translate(0,0,z)};
      const limb=merge([-1,1].flatMap(s=>[box(C.Ri,C.Ro,s>0?.6:-C.w/2,s>0?C.w/2:-.6,-C.H+C.yoke+1,C.H-C.yoke-1)]));
      const arms=merge([arm(C.H-C.yoke),arm(-C.H)]);
      const clamps=merge([-1,1].flatMap(s=>[-1,1].flatMap(z=>[box(C.Ri-6,C.Ro+6,s*(C.w/2)+(s>0?0:-5),s*(C.w/2)+(s>0?5:0),z*(C.H-C.yoke-32)-14,z*(C.H-C.yoke-32)+14)])));
      for(let k=0;k<C.n;k++){
        const deg=C.first+45*k,pc=piece('core','Limb between octants '+(k+1)+' and '+((k+1)%8+1),deg,{dx:700,out:90,front:zone(deg)});
        add(pc,limb,'iron','Return limb');add(pc,arms,'iron','Yoke arms');add(pc,clamps,'steel2','Limb clamps');
      }
    }
    // ---------- Poloidal field coils ----------
    {
      const P=D.p1,pc=piece('p1','Machine axis',0,{dz:600,lift:60});
      const at=[...P.z.map(z=>-z).reverse(),...P.z];
      add(pc,merge(at.map(z=>arc(rect(P.R-P.dr/2,P.R+P.dr/2,z-P.h/2,z+P.h/2,1.6),0,360,72))),'copper','Coil segments');
      const gaps=[-1,1].flatMap(s=>[56.5,110,163.5,217].map(z=>s*z)).concat(0);
      add(pc,merge(gaps.map(z=>arc(rect(P.R-14,P.R+14,z-(z?3.2:6.8),z+(z?3.2:6.8)),0,360,72))),'steel2','Spacer rings');
      add(pc,merge([-1,1].map(s=>arc(rect(P.R-19,P.R+17,...(s>0?[267.5,277]:[-277,-267.5])),0,360,72))),'steel','End rings');
    }
    D.pf.forEach(([name,R,z,w,h],i)=>{
      for(const s of [1,-1]){
        const pc=piece('pf',name+(s>0?' upper':' lower'),0,{dz:s*[340,210,190][i],lift:s*40}),Z=s*z;
        const list=name==='P2'?[[R-w/2,R-.8],[R+.8,R+w/2]]:[[R-w/2,R+w/2]];
        for(const [a,b] of list)parted(pc,rect(a,b,Z-h/2,Z+h/2,1.6),'copper','Winding');
        const g=name==='P2'?box(R-w/2-3,R+w/2+3,-9,9,Math.min(s*340.5,s*(z-h/2)),Math.max(s*340.5,s*(z-h/2)))
          :name==='P3'?box(361,R-w/2,-10,10,Z-14,Z+14):box(505,R-w/2,-9,9,Z-30,Z+30);
        partedAt(pc,g,'steel2',seq(16,k=>11.25+22.5*k),'Support blocks');
      }
    });
    D.div.forEach(([name,r0,r1,z0,z1],i)=>{
      const pc=piece('divCoils',name,0,{dz:-420,lift:-30});
      const t=1.4;
      parted(pc,rect(r0,r1,z0,z0+t),'steel2','Coil case');parted(pc,rect(r0,r1,z1-t,z1),'steel2','Coil case');
      parted(pc,rect(r0,r0+t,z0+t,z1-t),'steel2','Coil case');parted(pc,rect(r1-t,r1,z0+t,z1-t),'steel2','Coil case');
      const nx=Math.max(2,Math.round((r1-r0)/9)),nz=Math.max(2,Math.round((z1-z0)/9)),dx=(r1-r0-2*t)/nx,dz=(z1-z0-2*t)/nz;
      for(const mode of ['back','front']){
        const [s,l]=mode==='back'?[-67.5,225]:[157.5,135];
        add(pc,merge(seq(nx*nz,k=>{const a=r0+t+dx*(k%nx),b=z0+t+dz*Math.floor(k/nx);return arc(rect(a+.4,a+dx-.4,b+.4,b+dz-.4),s,l)})),'copper','Conductor blocks',{mode});
      }
    });
    // Error field correction coils, octants 1, 3, 5 and 7: each spans 70 degrees, 5.3 to 7 m from the axis (S4).
    {
      const zc=240,g=[];
      const at=(r,deg,z)=>{const u=unit(deg);return [u.x*r,u.y*r,z]};
      for(const s of [-1,1]){
        g.push(arc(rect(545,565,s*zc-8,s*zc+8,1),-28,56));
        for(const e of [-1,1])g.push(bar(at(553,e*27.6,s*zc),at(690,e*34.2,s*zc),18,15.6));
      }
      for(const e of [-1,1])g.push(box(-9,9,-9,9,-zc-8,zc+8).applyMatrix4(spin(e*34.3,690)));
      const coil=merge(g);
      for(const n of [1,3,5,7]){const q=(n-1)*45,pc=piece('efcc','Octant '+n,q,{dx:560,out:60,front:zone(q)});add(pc,coil,'bronze','Winding')}
    }

    // ---------- Toroidal field coils ----------
    const T=D.tf,full=[...T.half,...T.half.slice(1,-1).reverse().map(([r,z])=>[r,-z])];
    const spine=smooth([...full].reverse(),112,true); // runs so that a positive offset points outwards
    if(area(spine)<0)spine.reverse();
    const out=(d)=>offset(spine,d,true);
    D.tf.line=smooth(T.half.concat(T.half.slice(1,-1).reverse().map(([r,z])=>[r,-z])),48,true);
    {
      const width=(r)=>Math.min((T.wIn+(T.wOut-T.wIn)*Math.min(1,Math.max(0,(r-150)/300)))/2,r*Math.tan(5.625*DEG)-.5);
      const pack=merge([hoop(spine,-T.dr,T.dr,(r)=>.4,(r)=>width(r)),hoop(spine,-T.dr,T.dr,(r)=>-width(r),(r)=>-.4)]);
      const layer=hoop(spine,-T.dr+.7,T.dr-.7,()=>-.4,()=>.4);
      for(let k=0;k<T.n;k++){
        const deg=T.first+11.25*k,pc=piece('tf','Octant '+(Math.floor(((deg+22.5)%360)/45)+1)+', '+deg.toFixed(1)+'°',deg,{dx:520,out:60,front:zone(deg)});
        add(pc,pack,'wrap','Winding pancakes');add(pc,layer,'graphite','Pancake insulation');
      }
    }

    // ---------- Mechanical structure ----------
    {
      const a=out(T.dr+1.5),b=out(T.dr+8);
      // Outer shell of one octant: two toroidal girders above and below, tied by ribs that run between the coils.
      const run=(z0,z1)=>a.map((p,i)=>i).filter(i=>a[i][0]>345&&a[i][1]>=z0&&a[i][1]<=z1);
      const up=run(63,400),lo=run(-400,-63),cutUp=(f,t)=>up.slice(Math.floor(up.length*f),Math.ceil(up.length*t)+1),cutLo=(f,t)=>lo.slice(Math.floor(lo.length*f),Math.ceil(lo.length*t)+1);
      const girders=[cutUp(0,.16),cutUp(.46,.6),cutUp(.86,1),cutLo(0,.14),cutLo(.4,.54),cutLo(.84,1)];
      const mid=run(-400,400);
      const ribs=[-21.9,-11.25,11.25,21.9];
      const shellG=merge([...girders.map(l=>plate(l.map(i=>a[i]),l.map(i=>b[i]),-22.4,44.8,15)),
        ...ribs.map(t=>{const e=out(T.dr+13);return plate(mid.map(i=>a[i]),mid.map(i=>e[i]),t-.5,1,1)})]);
      for(let n=1;n<=8;n++){const q=(n-1)*45,pc=piece('structure','Outer shell, octant '+n,q,{dx:760,out:70,front:zone(q)});add(pc,shellG,'steel','Outer shell')}
      const cyl=piece('structure','Around the primary coil',0,{dz:-560,lift:60});
      add(cyl,arc(rect(105.8,109,-188,188),0,360,96),'steel','Inner cylinder');
      for(const s of [1,-1]){
        const pc=piece('structure',s>0?'Above the coils':'Below the coils',0,{dz:s*270,lift:s*60});
        // The collar fills the corner between the primary coil and the curved top of the coils.
        const edge=out(T.dr+2).filter(([r,z])=>z*s>192&&r<240).map(([r,z])=>[r,z*s]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);
        const collar=[[106,edge[0][1]],...edge,[240,340],[150,340],[128,318],[106,318]].map(([r,z])=>[r,z*s]);
        parted(pc,collar,'steel2','Inner collar');
        parted(pc,rect(336,361,Math.min(s*290,s*340),Math.max(s*290,s*340),2),'steel','Outer ring');
        partedAt(pc,box(238,337,-7,7,Math.min(s*298,s*338),Math.max(s*298,s*338)),'steel',seq(16,k=>11.25+22.5*k),'Ring spokes');
        if(s<0)partedAt(pc,box(296,330,-14,14,-449,-338),'steel2',seq(8,k=>22.5+45*k),'Support columns');
      }
    }

    // ---------- Vacuum vessel: one octant, repeated ----------
    const N=132,close=(pts)=>{const l=smooth(pts,N,true);return area(l)<0?l.reverse():l};
    // Start both skins at the outboard midplane so that equal indices face each other.
    const outerSkin=(()=>{const l=close(D.skinOut);let i0=0;l.forEach(([r,z],i)=>{if(r>300&&Math.abs(z)<Math.abs(l[i0][1])||l[i0][0]<300)i0=i});return seq(N,i=>l[(i+i0)%N])})();
    const innerDense=(()=>{const l=smooth(D.skinIn,1400,true);return l})();
    const innerSkin=outerSkin.map((p,i)=>{ // the inner point met by the outer normal
      const a=outerSkin[(i+N-1)%N],b=outerSkin[(i+1)%N],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;
      let best=innerDense[0],e=1e9;for(const q of innerDense){const dx=q[0]-p[0],dz=q[1]-p[1],along=dx*nx+dz*nz;if(along<0)continue;const d=Math.abs(dx*nz-dz*nx)+along*.02;if(d<e){e=d;best=q}}return best;
    });
    const Q=D.port,VP={r0:303,r1:331,hy:11};
    {
      const near=(test)=>{const l=outerSkin.map((p,i)=>i).filter(i=>test(outerSkin[i]));return [Math.min(...l),Math.max(...l)]};
      const hUp=outerSkin.findIndex(([r,z])=>z>Q.hz+2),hLo=N-[...outerSkin].reverse().findIndex(([r,z])=>z<-Q.hz-2)-1;
      const [v0,v1]=near(([r,z])=>z>0&&r>VP.r0-3&&r<VP.r1+3);
      const w=Math.asin((Q.hy+Q.t-.5)/446)/DEG,v=Math.asin((VP.hy+1.5)/317)/DEG;
      const angles=[...new Set([-22.5,...seq(15,k=>-21+3*k),22.5,-w,w,-v,v])].sort((p,q)=>p-q);
      const wall=shell(innerSkin,outerSkin,angles,[{t:[-w,w],s:[0,hUp]},{t:[-w,w],s:[hLo,N]},{t:[-v,v],s:[v0,v1]}]);
      // Bellows between the rigid sectors: three ridges on the outer skin, under the coils.
      const ridge=(d)=>offset(outerSkin,d,true),ring=[...seq(N,i=>i),0];
      const bellows=merge([-16.875,-5.625,5.625,16.875].flatMap(t=>[-.62,0,.62].map(e=>plate(ring.map(i=>ridge(-.2)[i]),ring.map(i=>ridge(3)[i]),t+e-.17,.34,1))));
      for(let n=1;n<=8;n++){
        const q=(n-1)*45,pc=piece('vessel','Octant '+n,q,{dx:110,out:40,front:zone(q)});
        add(pc,wall,'steel','Double wall');add(pc,bellows,'steel2','Bellows');
      }
      D.skins={inner:innerSkin,outer:outerSkin};
    }

    // ---------- Ports. The bolted cover is an illustrative flat seal ----------
    {
      const f=Q.face,g=f+Q.gasket,by=Q.fy-4,bz=Q.fz-4;
      const holes=[...seq(6,k=>[-1,1].map(s=>[s*by,-bz+2*bz*k/5])).flat(),...[-1,1].flatMap(s=>[-1,1].map(e=>[e*by/3,s*bz]))];
      const bored=holes.map(([y,z])=>[y,z,1.35]);
      const x0=411,neck=merge([duct([[x0,Q.hy,Q.hz],[440,Q.hy,Q.hz],[f-34,Q.hy,Q.hzo],[f-Q.ft,Q.hy,Q.hzo]],Q.t),flange(f-Q.ft,Q.ft,Q.fy,Q.fz,[Q.hy,Q.hzo],bored)]);
      const open=[Q.hy,Q.hzo],seal=flange(f,Q.gasket,Q.hy+5,Q.hzo+5,[Q.hy+1.5,Q.hzo+1.5]);
      const cover=merge([flange(g,Q.ft,Q.fy,Q.fz,null,bored),box(g+Q.ft,g+Q.ft+5,-3,3,-60,60),...[-40,0,40].map(z=>box(g+Q.ft,g+Q.ft+5,-27,27,z-3,z+3))]);
      const frame=flange(g,Q.ft,Q.fy,Q.fz,open,bored);
      const b=D.bolt,screw=merge([drum(b.af/Math.sqrt(3),b.head,6).translate(0,b.head/2,0),drum(b.r,b.len,12).translate(0,-b.len/2,0)]).rotateZ(-Math.PI/2);
      const nut=(()=>{const s=new THREE.Shape(seq(6,k=>new THREE.Vector2(b.af/Math.sqrt(3)*Math.cos(k*Math.PI/3),b.af/Math.sqrt(3)*Math.sin(k*Math.PI/3))));const h=new THREE.Path();h.absarc(0,0,b.r+.05,0,2*Math.PI,true);s.holes.push(h);const e=new THREE.ExtrudeGeometry(s,{depth:2,bevelEnabled:false,curveSegments:10});e.deleteAttribute('uv');return e.rotateY(Math.PI/2)})();
      const roof=(r)=>{let z=0,e=1e9;innerSkin.forEach(([x,y])=>{if(y>0&&Math.abs(x-r)<e){e=Math.abs(x-r);z=y}});return z};
      const rm=(VP.r0+VP.r1)/2,hr=(VP.r1-VP.r0)/2;
      // Upright duct: build along x, then stand it up. Its foot follows the slope of the wall.
      const chimney=duct([[0,VP.hy,hr],[1,VP.hy,hr]],1.6),p=chimney.attributes.position;
      for(let i=0;i<p.count;i++){const top=p.getX(i)>.5,y=p.getY(i),r=rm-p.getZ(i);p.setXYZ(i,r,y,top?352:roof(r)+2)}
      chimney.computeVertexNormals();
      const lid=merge([box(rm-hr-7,rm+hr+7,-15,15,352,355),box(rm-hr-7,rm+hr+7,-15,15,355.6,359)]);
      for(let n=1;n<=8;n++){
        const q=(n-1)*45,plain=![3,4,8].includes(n);
        const pc=piece('ports','Main port, octant '+n,q,{dx:250,out:60,front:zone(q),best:n===7});
        add(pc,neck,'steel','Port duct');
        add(pc,plain?cover:frame,'steel2','Cover plate',{ex:[46,0,0]});
        add(pc,seal,'copper','Gasket',{ex:[23,0,0]});
        inst(pc,screw,'bolt',holes.map(([y,z])=>shift(g+Q.ft,y,z)),'Bolts',{ex:[92,0,0]});
        inst(pc,nut,'bolt',holes.map(([y,z])=>shift(f-Q.ft-2,y,z)),'Nuts',{ex:[-24,0,0]});
        const up=piece('ports','Vertical port, octant '+n,q,{dx:110,dz:330,lift:40,front:zone(q)});
        add(up,chimney,'steel','Vertical duct');add(up,lid,'steel2','Vertical cover');
      }
    }

    // ---------- First wall ----------
    const inWall=smooth(D.wall,120,false),outWall=smooth(D.wallOut,120,false);
    const between=(line,test)=>line.filter(test);
    // Illustrative mounts: short plates from a line to the nearest point of the vessel wall. `half` is in degrees.
    const toWall=([r,z])=>innerDense.reduce((b,q)=>Math.hypot(q[0]-r,q[1]-z)<Math.hypot(b[0]-r,b[1]-z)?q:b);
    function mounts(points,half,t=2.4){
      return merge(points.map(p=>{
        const q=toWall(p),l=Math.hypot(q[0]-p[0],q[1]-p[1]),x=(q[0]-p[0])/l,z=(q[1]-p[1])/l,e=.4;
        const a=[p[0]-x*e,p[1]-z*e],b=[q[0]+x*e,q[1]+z*e];
        return arc([[a[0]-z*t,a[1]+x*t],[b[0]-z*t,b[1]+x*t],[b[0]+z*t,b[1]-x*t],[a[0]+z*t,a[1]-x*t]],-half,2*half,1);
      }));
    }
    const some=(line,n)=>seq(n,i=>line[Math.round((i+.5)*(line.length-1)/n)]);
    // Cut a line into `n` equal lengths with a gap, for tiles.
    function pieceUp(line,n,gap){
      const c=new THREE.CatmullRomCurve3(line.map(([x,y])=>V(x,y,0))),L=c.getLength();
      return seq(n,i=>seq(4,k=>{const p=c.getPointAt(Math.min(1,Math.max(0,((i+k/3)*L/n+(k===0?gap/2:k===3?-gap/2:0))/L)));return [p.x,p.y]}));
    }
    {
      // Inner wall guard limiters: 16, two per octant (S12 figure). Seven segments across each tile (S11).
      const line=between(inWall,([r,z])=>z<166&&z>-112),n=26; // about 10 cm tall tiles (S11)
      const width=9.3,seg=width/7; // degrees: about 30 cm at the wall (S11)
      const tiles=merge(pieceUp(line,n,.6).flatMap(l=>seq(7,k=>{const bow=[2.2,.9,.15,0,.15,.9,2.2][k];return plate(offset(l,bow,false),offset(l,6,false),-width/2+k*seg+.06,seg-.12,1)})));
      const backing=merge([plate(offset(line,6.6,false),offset(line,11,false),-3.6,7.2,3),mounts(some(offset(line,11,false),5),2.4)]);
      // Outer poloidal limiters flank the antennas.
      const far=between(outWall,([r,z])=>z<150&&z>-80),m=25;
      const tilesOut=merge(pieceUp(far,m,.6).flatMap(l=>seq(7,k=>{const bow=[2.2,.9,.15,0,.15,.9,2.2][k];return plate(offset(l,bow,false),offset(l,6,false),-2.1+k*.6+.03,.54,1)})));
      const backingOut=merge([plate(offset(far,6.6,false),offset(far,14,false),-1.3,2.6,1),mounts(some(offset(far,14,false),6),.9)]);
      for(let k=0;k<16;k++){
        const deg=11.25+22.5*k,pc=piece('limiters','Inner wall, '+deg.toFixed(1)+'°',deg,{dx:110,out:30,front:zone(deg)});
        add(pc,tiles,'beryllium','Beryllium tiles');add(pc,backing,'steel2','Support beam');
      }
      for(let k=0;k<8;k++)for(const e of [-12.8,12.8]){
        const deg=22.5+45*k+e,pc=piece('limiters','Outer wall, '+deg.toFixed(1)+'°',deg,{dx:110,out:-30,front:zone(deg)});
        add(pc,tilesOut,'beryllium','Beryllium tiles');add(pc,backingOut,'steel2','Support beam');
      }
      // Cladding between the guard limiters, set back from their faces.
      const back=between(inWall,([r,z])=>z<160&&z>-105);
      const panels=merge([...pieceUp(offset(back,7,false),13,.8).flatMap(l=>[-1,1].map(s=>plate(l,offset(l,1.6,false),s>0?.12:-6.1,5.98,2))),mounts(some(offset(back,8.6,false),4),5)]);
      for(let k=0;k<16;k++){
        const deg=22.5*k,pc=piece('cladding','Inner wall, '+deg.toFixed(1)+'°',deg,{dx:110,out:30,front:zone(deg)});
        add(pc,panels,'steel','Cladding panels');
      }
      // Upper dump plates: 64 poloidal beams of 8 tiles (S12).
      const roof=[...between(outWall,([r,z])=>r<303)].concat(between(inWall,([r,z])=>z>186).slice(1)).sort((p,q)=>p[0]-q[0]);
      const beam=merge(pieceUp(roof,8,.7).map(l=>plate(l,offset(l,-5,false),-2.25,4.5,1)));
      const rail=merge([plate(offset(roof,-5.6,false),offset(roof,-11,false),-1.1,2.2,1),mounts(some(offset(roof,-11,false),3),.8)]);
      for(let n=1;n<=8;n++){
        const q=(n-1)*45,pc=piece('dump','Octant '+n,q,{dx:110,dz:240,lift:30,front:zone(q)}),at=seq(8,k=>spin(-19.6875+5.625*k));
        inst(pc,beam,'beryllium',at,'Dump plate tiles');inst(pc,rail,'steel2',at,'Carrier beams');
      }
    }

    // Feet under the divertor coils.
    for(const pc of pieces.filter(p=>p.userData.part==='divCoils')){
      const [name,r0,r1,z0,z1]=D.div.find(d=>d[0]===pc.userData.label);
      const at={D1:[[r0+.4,z0+8],[r0+.4,z1-8]],D2:[[r0+8,z0+.4],[r1-6,z0+.4]],D3:[[r0+6,z0+.4],[r1-5,z0+.4]],D4:[[r0+6,z0+.4],[r1-.4,z1-10]]}[name];
      partedAt(pc,mounts(at,1.1),'steel2',seq(16,k=>11.25+22.5*k),'Coil feet');
    }

    // ---------- Divertor. Tile outlines read off S12 (+-2 cm) ----------
    {
      const M=24,span=360/M,g=.14;
      const thick=(a,b,t)=>[a,b,[b[0],b[1]-t],[a[0],a[1]-t]];
      const tilesOf={
        'Tiles 0 and 1':[thick([215,-128],[229.4,-131.8],3),[[230,-133],[236,-133],[241,-139],[242,-148],[241,-150],[236.6,-150],[236.6,-143],[233.4,-137],[230,-137]]],
        'Tile 3':[[[240.4,-151],[243,-160],[241,-169],[237,-169],[237,-151]]],
        'Tile 4':[[[232,-174],[238,-174],[244,-171],[253.6,-171],[253.6,-176],[232,-176]]],
        'Tile 6':[[[281.6,-172],[287,-171.6],[293,-174],[300,-175],[300,-177.5],[281.6,-176.4]]],
        'Tiles 7 and 8':[[[290,-151],[293,-151],[293,-168],[290,-168],[288,-160]],[[289,-150],[289,-142],[291,-138],[297,-134],[297,-138],[293.6,-140.6],[292.6,-143],[292.6,-150]]],
        'Tiles B and C':[[[306,-130],[319,-122],[319,-125.6],[306,-133.6]],[[320,-121],[331,-121],[331,-124.6],[320,-124.6]]]
      };
      const ex={'Tiles 0 and 1':[-30,0,34],'Tile 3':[-14,0,58],'Tile 4':[-10,0,30],'Tile 6':[14,0,30],'Tiles 7 and 8':[30,0,58],'Tiles B and C':[44,0,34]};
      const cut=Object.fromEntries(Object.entries(tilesOf).map(([k,l])=>[k,merge(l.flatMap(p=>seq(4,i=>arc(p,-span/2+i*span/4+g/2,span/4-g,2))))]));
      // Row 5: four stacks across the slope, thin lamellae along the ring. 24 x 4 x 96 = 9,216 drawn.
      const p5=[257,-160],q5=[281,-167],L=Math.hypot(24,7),tilt=Math.atan2(-7,24),per=96;
      const lamella=box(-2.86,2.86,-.31,.31,-3.7,0).rotateY(-tilt);
      const at=[];
      for(let s=0;s<4;s++)for(let i=0;i<per;i++){const f=(s+.5)/4,deg=-span/2+(i+.5)*span/per;at.push(spin(deg,p5[0]+(q5[0]-p5[0])*f,p5[1]+(q5[1]-p5[1])*f))}
      const wedge=merge(seq(2,i=>arc([[255.4,-163.7],[282,-171.4],[282,-175.8],[255.4,-175.8]],-span/2+i*span/2+g/2,span/2-g,3)));
      const base=merge([arc([[230,-177.7],[302,-178.6],[302,-180.6],[230,-180.6]],-span/2+.05,span-.1,5),arc([[230.4,-177.6],[236,-177.6],[236,-171.6],[231.4,-171.6],[231.4,-170],[236,-170],[236,-138.6],[230.4,-138.6]],-span/2+.05,span-.1,5),
        arc([[294,-177.8],[298,-178],[300.6,-150],[300.6,-139],[294,-141.4]],-span/2+.05,span-.1,5)]);
      // Feet pass between the coils D2 and D3 and outside D3.
      const feet=merge([266.5,298.5].map(r=>arc([[r-1.5,-180.5],[r+1.5,-180.5],[r+1.5,toWall([r,-215])[1]-1],[r-1.5,toWall([r,-215])[1]-1]],-1.2,2.4,1)));
      const arm=merge([-1,1].flatMap(s=>[box(299,331,s*24-2,s*24+2,-133,-126.4).translate(0,0,-3),box(215,231,s*18-2,s*18+2,-139,-134)]));
      const foot=merge([base,arm,feet]);
      for(let k=0;k<M;k++){
        const deg=(k+.5)*span,pc=piece('divertor','Sector at '+deg+'°',deg,{dx:110,dz:-330,lift:40,front:zone(deg),best:k===21});
        for(const [sub,geo] of Object.entries(cut))add(pc,geo,'coated',sub,{ex:ex[sub]});
        inst(pc,lamella,'tungsten',at,'Tile 5 lamellae',{ex:[0,0,78]});
        add(pc,wedge,'steel','Tile 5 carrier',{ex:[0,0,42]});
        add(pc,foot,'steel2','Base structure');
      }
    }

    // ---------- Heating ----------
    {
      // A2 antennas between octants 1-2, 2-3, 5-6 and 6-7 (S14 figure): four straps each (S15).
      const face=between(outWall,([r,z])=>z>-55&&z<105),hw=10.2;
      const bars=pieceUp(face,46,1.5),half=(s)=>s*5.2;
      const screen=merge([-1,1].flatMap(s=>bars.map(l=>plate(l.slice(0,4),offset(l,1.8,false),half(s)-4.8,9.6,3))));
      const straps=merge([-7.6,-2.8,2.8,7.6].map(t=>plate(offset(face,6,false),offset(face,8,false),t-1.5,3,1)));
      const housing=merge([plate(offset(face,15,false),offset(face,18,false),-hw,2*hw,7),...[-hw,-.35,hw-.5].map(t=>plate(offset(face,.4,false),offset(face,15,false),t,.5+(t===-.35?.2:0),1)),
        mounts(some(offset(face,18,false),4),6),...[[0,2],[face.length-3,face.length]].map(([i,j])=>plate(offset(face,2.2,false).slice(i,j),offset(face,15,false).slice(i,j),-hw,2*hw,7))]);
      for(const [a,b,deg] of [[1,2,22.5],[2,3,67.5],[5,6,202.5],[6,7,247.5]]){
        const pc=piece('icrh','Between octants '+a+' and '+b,deg,{dx:110,out:-40,front:zone(deg),best:deg===22.5});
        add(pc,screen,'steel','Faraday screen',{ex:[-46,0,0]});add(pc,straps,'copper','Current straps',{ex:[-20,0,0]});add(pc,housing,'steel2','Antenna housing');
      }
      // Lower hybrid launcher through the main port of octant 3 (S14 figure).
      const lh=piece('lh','Octant 3',90,{dx:420,out:-40}),cells=[];
      for(let i=0;i<9;i++)cells.push(box(388,397,-19.2+i*4.8-.35,-19.2+i*4.8+.35,-31,31));
      for(let j=0;j<=12;j++)cells.push(box(388,397,-19.4,19.4,-30.6+j*5.1-.4,-30.6+j*5.1+.4));
      add(lh,merge(cells),'steel2','Waveguide grill');
      add(lh,merge([box(397,640,-19.4,19.4,-31,31),box(640,672,-15,15,-27,27)]),'bronze','Waveguide stack');
      const rim=[[-24.4,24.4,32.4,38],[-24.4,24.4,-38,-32.4],[-26.2,-20.4,-32,32],[20.4,26.2,-32,32]];
      add(lh,merge(rim.map(([a,b,c,d])=>box(385,391,a,b,c,d))),'beryllium','Launcher frame');
    }
    // Neutral beam boxes at octants 4 and 8 (S14 figure). Tangency radii 1.85 and 1.31 m, so the box axis passes 1.58 m from the machine axis.
    {
      const Rt=158,lay=135+Math.asin(Rt/560)/DEG; // axis direction that meets the port of octant 4 at R = 5.6 m
      const tilt=lay-135,place=new THREE.Matrix4().makeRotationZ(tilt*DEG).multiply(shift(0,-Rt,0));
      const put=(g)=>g.applyMatrix4(place);
      const s0=800,s1=1110,w=145,h=290,c=34;
      const oct=[[-w+c,-h],[w-c,-h],[w,-h+c],[w,h-c],[w-c,h],[-w+c,h],[-w,h-c],[-w,-h+c]];
      const solid=(poly,x0,x1)=>{const sh=new THREE.Shape(poly.map(p=>new THREE.Vector2(...p))),g=new THREE.ExtrudeGeometry(sh,{depth:x1-x0,bevelEnabled:false});g.deleteAttribute('uv');return g.applyMatrix4(new THREE.Matrix4().makeBasis(V(0,1,0),V(0,0,1),V(1,0,0)).setPosition(x0,0,0))};
      const body=put(solid(oct,s0,s1));
      const rib=(x)=>solid(oct.map(([y,z])=>[y+Math.sign(y)*6,z+Math.sign(z)*6]),x-4,x+4);
      const ribs=put(merge([s0+10,s0+(s1-s0)/3,s0+2*(s1-s0)/3,s1-10].map(rib)));
      const frame=put(merge([-1,1].flatMap(y=>[s0+30,s1-30].map(x=>box(x-14,x+14,y*(w-40)-14,y*(w-40)+14,-590,-h+1))).concat([box(s0+10,s1-10,-w+10,w-10,-594,-586)])));
      // The duct turns from the port direction to the beam direction inside the valve.
      const f=Q.face+Q.gasket+Q.ft,neckIn=duct([[f,Q.hy,Q.hzo],[f+30,Q.hy+3,Q.hzo]],3);
      const valve=put(merge([drum(66,150,48).rotateX(Math.PI/2).translate(642,0,0),box(610,674,-30,30,74,112)]));
      const collar=put(duct([[696,34,62],[800,48,78]],4)),stub=put(duct([[573,26,58],[590,28,58]],3));
      const pini=(y,z,ty,tz)=>{
        const m=shift(s1,y,z).multiply(new THREE.Matrix4().makeRotationZ(ty*DEG)).multiply(new THREE.Matrix4().makeRotationY(-tz*DEG));
        const cyl=(r,a,b,seg=28)=>drum(r,b-a,seg).rotateZ(-Math.PI/2).translate((a+b)/2,0,0).applyMatrix4(m);
        return {tube:[cyl(24,-8,58),cyl(31,54,60)],drum:[cyl(28,60,104)],back:[cyl(31,104,110),cyl(20,110,136)]};
      };
      const all=[-1,1].flatMap(y=>[-1.5,-.5,.5,1.5].map(k=>pini(y*70,k*96,y*3,k*5.4)));
      const get=(k)=>put(merge(all.flatMap(x=>x[k])));
      const tubes=get('tube'),drums=get('drum'),backs=get('back');
      for(const n of [4,8]){
        const q=(n-1)*45,pc=piece('nbi','Octant '+n,q,{dx:470*Math.cos(tilt*DEG),dy:470*Math.sin(tilt*DEG),out:70});
        add(pc,body,'blue','Injector box');add(pc,ribs,'steel2','Box ribs');add(pc,frame,'graphite','Support frame');
        add(pc,merge([neckIn.clone(),stub.clone(),collar.clone()]),'steel','Beam duct');add(pc,valve,'steel2','Rotary valve');
        add(pc,merge([tubes.clone(),backs.clone()]),'steel','Ion sources');add(pc,drums,'teal','Source insulators');
      }
    }

    // Drop triangles without area, once per shared buffer.
    const seen=new Set(),a=V(),b=V(),c=V();
    root3.traverse(m=>{
      if(!m.isMesh||seen.has(m.geometry))return;
      const g=m.geometry,p=g.attributes.position,ix=g.index?.array,n=ix?.length??p.count,keep=[];seen.add(g);
      for(let j=0;j<n;j+=3){
        const [x,y,z]=ix?[ix[j],ix[j+1],ix[j+2]]:[j,j+1,j+2];
        a.fromBufferAttribute(p,x);b.fromBufferAttribute(p,y).sub(a);c.fromBufferAttribute(p,z).sub(a);
        const s=b.lengthSq()*c.lengthSq();if(s-b.dot(c)**2>s*1e-9)keep.push(x,y,z);
      }
      if(keep.length!==n)g.setIndex(keep);
    });
    return {root:root3,pieces};
  }
  root.MachineGeometry={build,D};
})(globalThis);
