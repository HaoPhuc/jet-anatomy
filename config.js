// How JET looks and opens. The shared viewer of the frame reads this.
(function(root) {
  // The iron transformer core with its limbs and every second toroidal coil, as line art from the sizes in machine.js.
  function drawing({ core, tf }) {
   const elevation = 17 * Math.PI / 180, tilt = Math.sin(elevation), rise = Math.cos(elevation), rear = [], front = [];
   const at = (r, z, a) => (r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)*tilt - z*rise).toFixed(1);
   const line = (pts, a) => 'M'+pts.map(([r,z]) => at(r,z,a)).join('L');
   for (let i=0; i<core.n; i++) {
     const a = (core.first+i*360/core.n)*Math.PI/180, H = core.H, R = core.Ro;
     (Math.sin(a)<0 ? rear : front).push('<path class="limb" d="'+line([[core.rc,H],[R,H],[R,-H],[core.rc,-H]],a)+line([[core.rc,H-core.yoke],[core.Ri,H-core.yoke],[core.Ri,-H+core.yoke],[core.rc,-H+core.yoke]],a)+'"/>');
   }
   const step = tf.line.filter((_,i) => i%3===0), coils = [];
   for (let i=0; i<tf.n; i+=2) { const a=(tf.first+i*360/tf.n)*Math.PI/180; if (Math.sin(a)>-.2) coils.push('<path d="'+line(step,a)+'Z"/>'); }
   const w = core.rc;
   return '<g opacity=".38">'+rear.join('')+'</g><g class="bands" opacity=".55">'+coils.join('')+'</g><g class="stack"><path d="M'+[-w,-core.H*rise]+'V'+core.H*rise+'M'+[w,-core.H*rise]+'V'+core.H*rise+'"/></g>'+front.join('');
  }

  root.MACHINE = {
    scale: { unit: 'cm', cmPerUnit: 1, line: 2.2, floorZ: -640, floorR: 1050, dist: 6000, zMax: 450 },
    home: { az: -131, el: 24 },
    matte: ['iron', 'wrap', 'blue', 'graphite'],
    fine: ['beryllium', 'tungsten', 'coated', 'graphite'], // wall tiles only clutter the ghost
    legend: [['steel', 'Steel and Inconel'], ['copper', 'Copper coils'], ['wrap', 'Insulated copper coils'], ['iron', 'Transformer iron'], ['beryllium', 'Beryllium'], ['tungsten', 'Bulk tungsten'], ['coated', 'Tungsten-coated tiles'], ['plasma', 'Plasma']],
    draft: 'JET · ITER-LIKE WALL',
    say: 'Inspect divertor',
    drawing,
    // The D section with its lower X-point and the two divertor legs, from the plasma numbers of machine.js.
    plasma: (THREE, D) => MachinePlasma.dshape(D.plasma).glow()(THREE),
  };
})(globalThis);
