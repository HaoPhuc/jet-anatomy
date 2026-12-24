// What makes this machine JET: counts, positions and the shape of the plasma inside the wall.
await settle();
const D=MachineGeometry.D,of=id=>A.piecesOf.get(id),mesh=(pc,sub)=>pc.children.find(m=>m.userData.sub===sub);
const deg=pc=>((pc.parent.rotation.z*180/Math.PI)%360+360)%360;
ok(of('tf').length===32,'32 D-shaped toroidal field coils');
ok(of('core').length===9,'eight return limbs and one centre column');
ok(of('pf').length===6&&of('divCoils').length===4&&of('efcc').length===4,'six outer poloidal, four divertor and four error field coils');
ok(of('efcc').map(deg).map(Math.round).sort((a,b)=>a-b).join()==='0,90,180,270','error field coils at octants 1, 3, 5 and 7');
ok(of('nbi').map(p=>p.userData.label).join()==='Octant 4,Octant 8'&&of('nbi').map(deg).map(Math.round).join()==='135,315','beam boxes at octants 4 and 8');
ok(of('icrh').map(p=>deg(p)).join()==='22.5,67.5,202.5,247.5','antennas between octants 1-2, 2-3, 5-6 and 6-7');
const lam=of('divertor').reduce((n,p)=>n+mesh(p,'Tile 5 lamellae').count,0);
ok(lam===9216&&lam>9000,'tile 5 draws 9,216 lamellae, as its sheet says');
const dump=of('dump').reduce((n,p)=>n+mesh(p,'Dump plate tiles').count,0);
ok(dump===64,'64 dump plate beams');
ok(of('limiters').filter(p=>p.userData.label.startsWith('Inner')).length===16,'16 inner guard limiters');
// The bore of each main port sits in the gap between two coils.
ok([1,2,3,4,5,6,7,8].every(n=>of('tf').every(p=>Math.abs(((deg(p)-(n-1)*45+540)%360)-180)>5)),'no coil stands in front of a main port');
// Plasma against the first wall: every edge point lies inside the wall outline with a gap.
const wall=[...D.wall,[236,-133],[241,-150],[241,-169],[254,-171],[281,-167],[293,-174],[288,-160],[289,-142],[297,-134],[319,-122],...D.wallOut];
const inWall=([x,y])=>{let c=false;for(let i=0,j=wall.length-1;i<wall.length;j=i++){const [a,b]=wall[i],[u,v]=wall[j];if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)c=!c}return c};
ok(D.plasma.line.every(inWall),'the drawn plasma edge stays inside the first wall');
const low=D.plasma.line.reduce((a,p)=>p[1]<a[1]?p:a);
ok(Math.hypot(low[0]-D.plasma.legs[0][0][0],low[1]-D.plasma.legs[0][0][1])<3,'both divertor legs start at the X-point');
// Overview drawing, tab icon and view controls.
ok(document.querySelectorAll('#inspBody .winding .limb').length===8,'the overview drawing shows eight limbs');
ok(!A.state.cut,'complete assembly on arrival');
document.querySelector('#bCut').click();await settle();
ok(A.state.cut&&of('vessel').filter(p=>!p.children[0].visible).length===3,'the cutaway opens octants 5, 6 and 7');
document.querySelector('#plasmaSwitch').click();await settle();
ok(!A.state.plasma&&!of('plasma')[0].children[0].visible&&location.hash.includes('plasma=0'),'plasma switch uncovers the wall and updates the link');
document.querySelector('#plasmaSwitch').click();
A.setMode('full');await settle();
ok(!A.state.cut&&of('tf').every(pc=>pc.children.every(m=>m.visible)),'all coils visible in full mode');
A.setMode('cut');await settle();
const before=A.linkOf().split('view=')[1];
A.select('divertor',of('divertor')[2]);await settle();
ok(A.linkOf().split('view=')[1]===before,'selection leaves the camera unchanged');
A.openExample();await settle();
ok(A.iso.part==='divertor'&&A.iso.apart&&A.iso.focus.userData.best,'the worked example opens one divertor sector');
A.setStep(1);A.setGhost(false);A.setSpread(1.2);A.keep('Tile 5 lamellae');await settle();
const url=A.linkOf(),focus=A.iso.focus,row=mesh(focus,'Tile 5 lamellae');
ok(Math.abs(row.position.z-78*1.2)<.01,'the lamellae lift by the documented step and spread');
ok(inside(A.screenRectOf('divertor'),freeRect()),'the open sector fits above the controls');
A.endInspect();await settle();A.applyLink(url);await settle();
ok(A.iso.focus===focus&&A.iso.step===1&&A.iso.pins.includes('Tile 5 lamellae')&&url.includes('gap=1.2'),'the link restores sector, step, spread and sheet');
// Run guide and chart.
A.endInspect();await settle();A.showPane('run');
ok(document.querySelectorAll('#inspBody dl.history dt').length===A.docs.HISTORY.length,'the run guide lists the history');
ok([...document.querySelectorAll('#inspBody dl.history dd')].every(d=>d.querySelector('.chip')),'every history line carries a source');
A.showPane('chart');
ok(document.querySelectorAll('#inspBody .lawson .pt.own').length===2,'the chart marks the two ITER-like wall points as this machine');
return out;
