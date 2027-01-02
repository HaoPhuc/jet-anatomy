// Public evidence for JET with the ITER-like wall. A drawing choice is never a measured machine dimension.
// Where two sources disagree, both rows stay. Nothing is averaged.
(function(root) {
  const sources=[
    ['Focus On: JET','Focus On: JET, EFD-R(07)01','J. Mlynar, EFDA','https://euro-fusion.org/wp-content/uploads/2023/12/Focus_on_JET.pdf','2007','Written before the ITER-like wall. Pages 20 and 21 give the coils, core, vessel, size and parameter table. The drawing on page 20 (fig. 2) was read for coil and core positions, to about 0.2 m.'],
    ['40 years of JET','40 years of JET operations: a unique contribution to fusion science','F. G. Rimini and others, Plasma Phys. Control. Fusion 67 033001','https://scientific-publications.ukaea.uk/wp-content/uploads/RIMINI_2025_PLASMA_PHYS-_CONTROL-_FUSION_67_033001.PDF','2025','Table 1 gives design and achieved values. Figure 2 and the text give the history.'],
    ['Design-stage magnets','Non-superconducting magnet structures for near-term, large fusion experimental devices','J. File and others, Princeton Plasma Physics Laboratory','https://www.osti.gov/servlets/purl/7182997','1980-10','JET at the design stage: section 6, table 3 and the coil drawing in fig. 22. As-built values may differ.'],
    ['Error field coils','On the use of error field correction coils in JET','L. Piron and others, Fusion Eng. Des. 197 114069','https://scientific-publications.ukaea.uk/wp-content/uploads/1-S2-0-S092037962300649X-MAIN.PDF','2023','Section 2 gives the number, octants, span, turns and current of the external coils.'],
    ['Wall cross-section','Neural surrogates for fast Grad-Shafranov equilibria reconstruction','E. Lewis and others, 48th EPS conference, P2a.120','https://discovery.ucl.ac.uk/10170825/7/Andreopoulos_P2a.120.pdf','2022','Figure 1 has radius and height axes. First wall, vessel skins, divertor coils and port edges were read from it, to 3 to 8 cm.'],
    ['Coils and core','Poloidal coils and transformer core for JET: design and manufacture','J. R. Last and others, IEEE Trans. Magn. 17 (abstract)','https://www.osti.gov/biblio/6230885','1981-09','Total weight of the poloidal coils, the largest diameter, the eight return limbs and the core weight.'],
    ['Major systems','The JET machine: design, construction, and operation of the major systems','M. Huguet and others, Fusion Technology 11 (abstract)','https://wx1.ans.org/pubs/journals/fst/a_25000','1987-01','Toroidal coil current, energy per pulse, coil insulation and the welded Inconel vessel.'],
    ['Vessel design','J.E.T. (Joint European Torus) vacuum vessel','G. H. Rappe, Rev. Phys. Appl. 12 (abstract)','https://www.osti.gov/etdeweb/biblio/6369627','1977-10','Design of the 32 rigid sectors, the bellows, their alloys and the bakeout.'],
    ['Divertor coils','The JET divertor coils','E. Bertolini and others, IEEE Trans. Magn. 28 (abstract)','https://www.osti.gov/biblio/5293910','1992-01','Construction of the coils inside the vessel, in Inconel cases with epoxy.'],
    ['Beryllium wall','Design, manufacture and initial operation of the beryllium components of the JET ITER-like wall','V. Riccardo and others','https://arxiv.org/abs/1311.5075','2013','Wall materials by region, beryllium area and the cuts in the tiles.'],
    ['Beryllium tiles','Beryllium plasma-facing components for the ITER-like wall project at JET','M. J. Rubel and others, J. Phys. Conf. Ser. 100 062028','https://inspirehep.net/files/a349455019f853315c490b21ffb935ad','2008','Where the beryllium tiles sit, their approximate size and the seven-segment assembly.'],
    ['Tile layout','Unmitigated plasma disruptions damage effect to the beryllium limiters in JET fusion device','I. Jepu and others, UKAEA-CCFE-CP(25)29','https://scientific-publications.ukaea.uk/wp-content/uploads/UKAEA-CCFE-CP2529.PDF','2025','Dump plate beams and tiles in section 2. Divertor tile outlines and the inner limiter count were read from its figures, to about 2 cm.'],
    ['Wall materials','Plasma facing materials for the JET ITER-like wall','C. Thomser and others, Fusion Sci. Technol. 62','https://scientific-publications.ukaea.uk/wp-content/uploads/Published/FSTvol62p1.pdf','2012','Figure 5 gives the lamella count of tile 5. Figure 6 gives the divertor tile numbers and coatings.'],
    ['Beam sources','Role of NBI ion sources in achieving the world record fusion energy at JET','D. B. King and others, conference slides','https://indico.stfc.ac.uk/event/1192/contributions/8795/attachments/3161/5779/Role%20of%20Ion%20Sources%20in%20JET%20Record.pdf','2025','Slides 6 to 8: injector boxes, sources, tangency radii and the plan of all heating systems by octant. Also the record pulses.'],
    ['Ion cyclotron heating','40 years of ICRF operation on JET: challenges and achievements','P. Dumortier, conference slides','https://www.ipp.mpg.de/5533775/RFPPC2025-05-20_I-13_Pierre_Dumortier.pdf','2025-05-20','Antenna straps, area, frequency range and amplifiers.'],
    ['Tungsten tile 5','Detailed design of a solid tungsten divertor row for JET','Ph. Mertens, 13th PFMC workshop slides','https://www.ipp.mpg.de/1532720/I-06_Mertens.pdf','2011-05-10','Area, load, lamella stacks and Inconel 625 carrier of tile 5. A camera frame on its slides guides the plasma colour.'],
    ['Triple products','Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria','S. E. Wurzel and S. C. Hsu, arXiv:2505.03834','https://arxiv.org/abs/2505.03834','2025','Table I gives temperature, density, confinement time and triple product by shot. Table IV gives fusion gain.'],
    ['Final plasma','Pioneering JET delivers final plasma','UK Atomic Energy Authority','https://www.gov.uk/government/news/pioneering-jet-delivers-final-plasma','2023-12-20','Last pulse, its number and the plans after operation.'],
    ['Salient features','JET’s salient features','EUROfusion','https://euro-fusion.org/devices/jet/jets-salient-features/','Undated','Current page. Plasma size and volume, and heating power.'],
    ['Long pulses','Operational challenges for long pulses on JET-ILW','D. B. King and others, Plasma Phys. Control. Fusion 67 085011','https://scientific-publications.ukaea.uk/wp-content/uploads/KING_2025_PLASMA_PHYS-_CONTROL-_FUSION_67_085011.PDF','2025','Order of a pulse with the ITER-like wall and its clock times.'],
    ['Record, 2023','JET’s final tritium experiments yield new fusion energy record','UK Atomic Energy Authority','https://www.gov.uk/government/news/jets-final-tritium-experiments-yield-new-fusion-energy-record','2024-02-08','The 69 MJ record.'],
    ['Record, EUROfusion','Breaking New Ground: JET Tokamak’s Latest Fusion Energy Record Shows Mastery of Fusion Processes','EUROfusion','https://euro-fusion.org/eurofusion-news/dte3record/','2024-02-08','The same record to two decimals, and the fuel mass.'],
    ['Milestones','Milestones','Max Planck Institute for Plasma Physics','https://www.ipp.mpg.de/16759/','Undated','Dates of the opening and the tritium experiments.'],
    ['Pellet injector','Disruption thermal load mitigation with shattered pellet injection on the Joint European Torus (JET)','U. A. Sheikh and others, Nucl. Fusion 61','https://www.osti.gov/pages/servlets/purl/1865736','2021','The vertical injector for shattered pellets.'],
    ['Lower hybrid, 1995','Operation of the 3.7 GHz LHCD system in JET','M. Lennholm and others, conference paper (abstract)','https://www.osti.gov/biblio/505965','1995-12','Its title gives the frequency. Its abstract gives the power coupled to the plasma, before this wall.']
  ];
  const SOURCES=sources.map(([short,title,who,url,date,gives],i)=>({id:'S'+(i+1),short,title,who,url,date,gives,accessed:'2026-12-24'}));
  const GROUPS=[{id:'inside',name:'Plasma and wall'},{id:'field',name:'Magnets and core'},{id:'boundary',name:'Vessel and structure'},{id:'heating',name:'Heating systems'}];
  const a='assumed', d='derived', u='awaiting';
  const PARTS=[], SUBMAP={}, SUBDOCS={};
  function part(id,name,group,count,color,what,specs,know='',basis=a){PARTS.push({id,name,group,count,color,what,specs,know,basis,connects:[]})}
  function sheet(id,sub,rows,note){SUBMAP[id+'|'+sub]=id+'|'+sub;SUBDOCS[id+'|'+sub]={title:sub,rows,note}}

  // ---------- Plasma and wall ----------
  part('plasma','Plasma','inside',1,'#f6509e','A ring of hot, electrically charged gas held by magnetic fields. In the last campaigns the fuel was a mix of deuterium and tritium (D-T).',[
    ['Major radius','2.96 m','S1'],['Major radius, other source','3 m','S19'],
    ['Half width and half height, 2007 table','1.25 m and 2.10 m','S1'],['Minor radius, other source','0.9 m','S19'],
    ['Plasma volume','90 m³','S19'],['Highest current, before this wall','7 MA limiter, reached in 1987',['S2','S1']],['Highest current with an X-point','6 MA, year not given','S2'],['Current, 2021 and 2023 record pulses','2.5 MA','S14'],
    ['Record fusion energy','69 MJ','S21'],['Elongation and triangularity',null,u],
    ['Radius and half width drawn','2.88 m and 0.93 m',a],['Drawn volume','About 76 m³ from the mesh',d]
  ],'The outline is fitted inside the published wall, so it is schematic. No source opened here shows the plasma edge of a record pulse with a scale. The two sizes differ because the 2007 table and the current page were written for different periods or definitions. Colour follows a camera frame: a pink edge, brightest at the divertor.');
  sheet('plasma','Plasma boundary',[['X-point drawn','R 2.63 m, Z −1.33 m',a],['Strike points drawn','Tile 3 and tile 5',a],['Colour','Pink edge, dark core','S16']],'The X-point is where the field lines cross and open towards the divertor.');

  part('divertor','Divertor','inside',24,'#60758b','Heat and particles that leave the plasma follow field lines down to these tungsten tiles. Gas is pumped away below.',[
    ['Tile numbers','0, 1, 3, 4, 5, 5a, 6, 7, 8, B, C. The small 5a is not drawn','S13'],['Tile 5','Bulk tungsten','S13'],['Other tiles','Tungsten-coated carbon fibre composite','S13'],
    ['Lamellae in tile 5','More than 9,000','S13'],['Lamellae drawn','24 × 4 × 96 = 9,216',d],['Tile 5 area','About 4 m²','S16'],
    ['Tile outlines','Read off a figure, ±2 cm','S12'],['Sectors drawn','24',a],['Number of tile modules',null,u],['Fixings to the vessel',null,u]
  ],'The outer strike point often sat on tile 5, so that row is solid tungsten. The split into 24 sectors is a drawing choice.');
  sheet('divertor','Tiles 0 and 1',[['Substrate','Carbon fibre composite','S13'],['Coating on tile 1','20 to 25 µm tungsten','S13'],['Coating on tile 0','10 to 15 µm tungsten','S13'],['Outline','Figure, ±2 cm','S12']],'Tile 1 is the upper part of the inner vertical target. Tile 0 is the shelf above it.');
  sheet('divertor','Tile 3',[['Coating','10 to 15 µm tungsten','S13'],['Outline','Figure, ±2 cm','S12']],'Lower part of the inner vertical target.');
  sheet('divertor','Tile 4',[['Coating','10 to 15 µm tungsten','S13'],['Outline','Figure, ±2 cm','S12']],'Inner floor tile.');
  sheet('divertor','Tile 6',[['Coating','20 to 25 µm tungsten','S13'],['Outline','Figure, ±2 cm','S12']],'Outer floor tile.');
  sheet('divertor','Tiles 7 and 8',[['Coating','20 to 25 µm tungsten','S13'],['Outline','Figure, ±2 cm','S12']],'Together they form the outer vertical target.');
  sheet('divertor','Tiles B and C',[['Coating','10 to 15 µm tungsten','S13'],['Outline','Figure, ±2 cm','S12']],'The outer shelf between the target and the main chamber.');
  sheet('divertor','Tile 5 lamellae',[['Material','Bulk tungsten','S16'],['Number in the ring','More than 9,000','S13'],['Uniform load','7 MW/m² for less than 10 s','S16'],['Stacks drawn across the tile','4',a],['Pitch drawn','2π × 2.69 m ÷ 2,304 = 7.3 mm',d]],'Thin upright slices, clamped so that the brittle metal stays in compression. The slices also stop large eddy currents.');
  sheet('divertor','Tile 5 carrier',[['Material','Inconel 625','S16'],['Tilt','16.8°','S16'],['Profile drawn','Solid wedge',a]],'The real carrier has deep cuts and openings. The model fills them in.');
  sheet('divertor','Base structure',[['Profile and brackets drawn','Simplified',a],['Construction drawing',null,u]],'The base carries all tile rows. JET cooled the tiles between pulses, not with water inside them.');

  part('limiters','Beryllium limiters','inside',32,'#a9b7b2','Raised poloidal beams of beryllium tiles. They touch the plasma first and shield the wall behind them.',[
    ['Material','Bulk beryllium','S10'],['Inner wall beams','16, two per octant, counted in a figure','S12'],['Outer wall beams drawn','16',a],['Number of outer beams',null,u],
    ['Main tile size','About 10 × 30 × 6 cm','S11'],['New beryllium surface in the machine','About 40 m²','S10']
  ],'Beryllium is light, so what enters the plasma from the wall does less harm than tungsten would.');
  sheet('limiters','Beryllium tiles',[['Assembly','7 beryllium segments on one carrier','S11'],['Surface cuts','12 × 12 mm squares, 16 mm deep','S10'],['Rows drawn','26 inner, 25 outer',a]],'The fine surface cuts limit heat stress. They are too small to draw here.');
  sheet('limiters','Support beam',[['Tile carrier','Vacuum-cast Inconel 625','S11'],['Beam profile drawn','Simplified',a]],'The mounts to the vessel wall are drawn as short plates. Their real shape is not in the sources opened here.');

  part('dump','Upper dump plates','inside',8,'#8fa39c','Beryllium tiles across the roof of the chamber. They take the load when a plasma moves upwards and ends.',[
    ['Beams around the ring','64','S12'],['Tiles per beam','8','S12'],['Tiles in total','64 × 8 = 512',d],['Tile width drawn','4.5°',a]
  ],'The tiles are named DP1 at the inner end to DP8 at the outer end.');
  sheet('dump','Dump plate tiles',[['Material','Bulk beryllium','S10'],['Tile thickness drawn','50 mm',a]],'Each group shown here is one octant of eight beams.');
  sheet('dump','Carrier beams',[['Material','Beryllium-coated Inconel','S10'],['Profile drawn','Simplified',a]],'The carriers are coated so that no bare Inconel faces the plasma.');

  part('cladding','Inner wall cladding','inside',16,'#c3cbd6','Recessed panels between the inner limiters. They cover the vessel wall where the limiters do not.',[
    ['Material','Beryllium-coated Inconel','S10'],['Coating','8 µm beryllium','S11'],['Panel pattern drawn','13 rows, 2 columns',a],['Set-back drawn','70 mm behind the limiter face',a]
  ]);
  sheet('cladding','Cladding panels',[['Base','Cast Inconel','S11'],['Panel layout',null,u]],'The coating is evaporated onto the metal.');

  // ---------- Magnets and core ----------
  part('tf','Toroidal field coils','field',32,'#c7a56a','32 copper coils shaped like a D. They surround the vessel and make the strong field around the ring.',[
    ['Coils','32','S1'],['Field, 2021 and 2023 record pulses','3.86 T','S14'],['Highest field, from 1999','4 T',['S2','S1']],['Design field','3.45 T','S2'],['Coil current at design performance, 1987','67 kA','S7'],
    ['Turns per coil','2 pancakes × 12 = 24','S3'],['Weight per coil','12 t','S3'],['Height and width','5.68 × 3.86 m','S3'],
    ['Angle between coils','360° ÷ 32 = 11.25°',d],['Radial position','Figure, ±0.1 m','S1'],['Drawn weight','1.523 m³ × 8.9 t/m³ = 13.6 t',d]
  ],'The coils are copper, not superconducting, so they heat up in each pulse. That limits how long JET can run. Shape and weight come from a design-stage report.','spec');
  sheet('tf','Winding pancakes',[['Conductor','Copper with silver','S3'],['Coolant, 1980 design','Water','S3'],['Coolant, 2007','Galden HT55','S1'],['Inner leg','373.5 × 260 mm, drawing','S3'],['Outer leg','371 × 338 mm, drawing','S3'],['Energy per pulse, 1987','5 GJ','S7'],['Nose taper drawn','Follows the 11.25° wedge',a]],'The insulation is based on epoxy resin. The tan colour stands for it.');
  sheet('tf','Pancake insulation',[['Between pancakes','8 mm','S3'],['Between turns','2 mm','S3'],['To ground','6 mm','S3']],'The thin dark line is the layer between the two pancakes.');

  part('core','Iron transformer core','field',9,'#b85231','A steel core that links the primary coil to the plasma. The plasma is the single-turn secondary of this transformer.',[
    ['Return limbs','8','S6'],['Weight, 1981 and 2007','About 2,800 t',['S6','S1']],['Weight, design stage','2,500 t','S3'],
    ['Height','About 11.8 m, figure ±0.4 m','S1'],['Limb radii drawn','6.0 to 7.5 m, figure ±0.2 m','S1'],['Limb width drawn','1.3 m',a],['Limb angles drawn','Between the octants',a],
    ['Drawn weight','340 m³ × 7.65 t/m³ = 2,600 t',d]
  ],'The eight limbs around the machine make JET easy to recognise. Newer large tokamaks use an air core instead.');
  sheet('core','Centre column',[['Material','Laminated steel','S6'],['Radius','About 0.5 m, figure','S1']],'It runs through the primary coil.');
  sheet('core','Return limb',[['Material','Laminated steel','S6'],['Drawn section','1.5 × 1.3 m',a]],'The magnetic flux returns through the limbs outside the coils.');
  sheet('core','Yoke arms',[['Drawn depth','1.4 m, figure','S1'],['Taper near the axis','Drawing choice',a]],'Arms at the top and bottom join the limbs to the centre column.');
  sheet('core','Limb clamps',[['Clamp detail',null,u],['Shape drawn','Simplified plates',a]],'The design stage describes thick side plates that hold the laminations.');

  part('p1','Primary coil (P1)','field',1,'#cc6637','A stack of copper coils around the centre column. Changing its current drives the current in the plasma.',[
    ['Segments drawn','10, counted in a figure','S1'],['Coils at design stage','12','S3'],['Turns per coil, design stage','8 layers × 6 turns','S3'],
    ['Primary current, one start-up mode','0 to 40 kA','S20'],['Mean radius','0.87 m, figure ±0.2 m','S1'],['Height','5.3 m, figure ±0.2 m','S1']
  ],'The 1980 report and the later drawing show different numbers of coils. Both are listed.');
  sheet('p1','Coil segments',[['Conductor','Water-cooled copper',['S3','S6']],['Radial width','0.36 m, figure','S1']],'Each segment is wound as a separate coil.');
  sheet('p1','Spacer rings',[['Shape drawn','Flat rings',a]],'They mark the gaps between the segments.');
  sheet('p1','End rings',[['Shape drawn','Flat rings',a]],'They close the top and bottom of the stack.');

  part('pf','Outer poloidal coils (P2 to P4)','field',6,'#b8622f','Three pairs of ring coils. They hold the plasma in place, shape it and keep it stable.',[
    ['Coils','6','S1'],['All poloidal coils together','About 350 t','S6'],['Largest diameter','10.9 m','S6'],
    ['Drawn diameter of P4','2 × (5.24 + 0.165) = 10.81 m',d],['P3 mean diameter, design','7.88 m','S3'],['P4 mean diameter, design','10.49 m','S3'],
    ['Heights','Figure, ±0.2 m','S1'],['Turns',null,u]
  ],'P2 sits near the top and bottom of the primary coil, P3 beside the top and bottom rings, P4 above and below the ports. The design report contradicts itself on P4: 10.49 m is not 31.3 ft.');
  sheet('pf','Winding',[['Conductor','Water-cooled copper','S6'],['Insulation','Epoxy-impregnated glass and polyimide tape','S6'],['Sections drawn','Figure, ±5 cm','S1']],'P2 is drawn as two packs side by side, as in the figure.');
  sheet('pf','Support blocks',[['Shape and number drawn','16 per ring',a],['Support drawing',null,u]],'The model needs something to hold the rings. The real supports are not in the sources opened here.');

  part('divCoils','Divertor coils (D1 to D4)','field',4,'#d2833f','Four ring coils inside the vessel, below the divertor. They form the X-point and move the strike points.',[
    ['Coils','4','S1'],['Installed','1992 to 1994','S2'],['Position','Figure, ±5 cm','S5'],['Current and turns',null,u]
  ],'They were assembled and sealed inside the vessel. D3 and D4 are drawn up to 5 cm inboard of the reading to clear the drawn wall. The order D1 to D4 from inside to outside is our reading.');
  sheet('divCoils','Coil case',[['Material','Inconel','S9'],['Wall drawn','14 mm',a]],'The case keeps the epoxy apart from the vessel vacuum.');
  sheet('divCoils','Conductor blocks',[['Insulation','Impregnated with epoxy resin','S9'],['Coolant, 2007','Galden HT55','S1'],['Block pattern drawn','Illustrative',a]],'Shown so that the cut face reads as a winding.');

  sheet('divCoils','Coil feet',[['Shape and number drawn','16 per ring',a]],'Short supports between coil and wall. The real supports are not in the sources opened here.');

  part('efcc','Error field correction coils','field',4,'#ce8047','Four large coils outside the vessel. They cancel small errors in the magnetic field.',[
    ['Coils','4, at octants 1, 3, 5 and 7','S4'],['Span','70° each','S4'],['Turns','16','S4'],['Highest current','6 kA per turn','S4'],['Distance from the axis','5.3 to 7 m','S4'],['Distance drawn','5.45 to 6.99 m, to clear coil P4',a],['Height drawn','4.8 m',a],['Height, as built',null,u]
  ],'The path between the published radii is a drawing choice.','spec');
  sheet('efcc','Winding',[['Section drawn','20 × 16 cm',a]],'The model draws one solid bar for the 16 turns.');

  // ---------- Vessel and structure ----------
  part('vessel','Vacuum vessel','boundary',8,'#9babbc','A double-walled ring made in eight octants. It holds the vacuum and carries everything inside.',[
    ['Major radius','2.96 m','S1'],['Cross-section','2.5 × 4.2 m, D-shaped','S1'],['Rigid sectors','32','S8'],['Material','All-welded Inconel','S7'],
    ['Usual temperature','About 200 °C','S1'],['Highest bake temperature, 2007','320 °C','S1'],['Bake temperature, design','500 °C','S8'],
    ['Volume to pump','More than 200 m³','S1'],['Wall outline','Figure, ±5 to 8 cm','S5'],['Wall thickness',null,u]
  ],'Drawn as an all-round double skin. The octant seams and bellows positions are drawing choices.');
  sheet('vessel','Double wall',[['Sector alloy, design','Inconel 600 or Nicrofer 7216','S8'],['Gap between the skins','Hot gas for baking','S8'],['Presentation','Skins filled solid at the cut',a]],'The outer line in the figure may include insulation. We took it as the outer skin.');
  sheet('vessel','Bellows',[['Alloy, design','Inconel 625','S8'],['Number drawn','4 per octant',a]],'Thin bellows between the sectors raise the electrical resistance around the ring.');

  part('ports','Main and vertical ports','boundary',16,'#657889','Openings between the coils for heating, pumps, measurement and maintenance.',[
    ['Octants','8','S14'],['Main ports drawn','8, one per octant',a],['Vertical ports drawn','8, top only',a],['Main duct height at the wall','About 0.72 m, figure','S5'],['Main duct width drawn','0.46 m',a],['Vertical duct','R 3.06 to 3.29 m, figure','S5'],['Vertical duct drawn','R 3.03 to 3.31 m',a],
    ['Port sizes and schedule',null,u],['Joint type drawn','Illustrative flat seal',a]
  ],'The bolted cover shows how such a joint works. It is not the JET joint, and it gives no fitting instruction.');
  sheet('ports','Port duct',[['Wall drawn','30 mm',a],['Flare','0.72 to 1.20 m high',a]],'The duct widens outside the coils, as in the 2007 drawing.');
  sheet('ports','Cover plate',[['Thickness drawn','40 mm',a],['Real port plugs',null,u]],'Octants 3, 4 and 8 have an open frame instead, for the systems that pass through.');
  sheet('ports','Gasket',[['Thickness drawn','6 mm',a],['Seal type',null,u]],'It lies between the two flanges, inside the bolts.');
  sheet('ports','Bolts',[['Number drawn','16 per port',a],['Clamped stack drawn','40 + 6 + 40 = 86 mm',d],['Tightening torque',null,u]],'The shanks pass through both flanges.');
  sheet('ports','Nuts',[['Height drawn','20 mm',a],['Shank past the nut','140 − 86 − 20 = 34 mm',d]],'They sit on the vessel side of the flange.');
  sheet('ports','Vertical duct',[['Radial edges','3.06 to 3.29 m, figure ±5 cm','S5'],['Width drawn','0.22 m',a]],'It leaves the roof between two coils.');
  sheet('ports','Vertical cover',[['Shape drawn','Flat plate',a]],'Pumping and measurement lines are left out.');

  part('structure','Mechanical structure','boundary',11,'#c9cfd8','A strong shell around the coils. It takes the twisting forces that the poloidal field puts on them.',[
    ['Outer shell, design','8 octants, stainless steel 304','S3'],['Inner collars, design','Magnetic steel, 8 sectors','S3'],['Inner cylinder, design','8 sectors','S3'],
    ['Position','2007 drawing, ±0.2 m','S1'],['Openings and ribs drawn','Simplified',a],['Weight, as built',null,u]
  ],'The real shell covers more of the coils. It is drawn as a cage here so that the coils stay visible.');
  sheet('structure','Outer shell',[['Skin drawn','65 mm',a],['Ribs drawn','4 per octant',a]],'Each octant is one piece in the model. The design splits each octant in two.');
  sheet('structure','Inner cylinder',[['Bearing height, design','3.5 m','S3'],['Drawn','3.76 m high, 32 mm thick',a]],'The straight legs of the toroidal coils press inwards on it.');
  sheet('structure','Inner collar',[['Role','Also part of the magnetic circuit','S3'],['Profile','2007 drawing, simplified','S1']],'It fills the corner between the primary coil and the curved top of the D coils.');
  sheet('structure','Outer ring',[['Material, design','Stainless steel or nodular cast iron','S3'],['Section drawn','25 × 50 cm',a]],'It joins the collar to the outer shell.');
  sheet('structure','Ring spokes',[['Number drawn','16 per side',a]],'They mark the link between collar and ring.');
  sheet('structure','Support columns',[['Number drawn','8',a],['As-built supports',null,u]],'Drawn so that the load path reaches the lower yoke. The real supports are not in the sources opened here.');

  // ---------- Heating ----------
  part('nbi','Neutral beam injectors','heating',2,'#637b96','Fast deuterium or tritium atoms cross the magnetic field and heat the plasma by collision.',[
    ['Injector boxes','2, at octants 4 and 8','S14'],['Sources per box','Up to 8','S14'],['Power achieved, 40-year review','34 MW','S2'],['Power, EUROfusion page','34 MW','S19'],['Power achieved, beam team','33 MW','S14'],['Design power','15 MW','S2'],
    ['Beam energy and current','125 kV and 65 A in deuterium','S14'],['Tangency radii','1.85 m and 1.31 m','S14'],['Mean tangency radius drawn','(1.85 + 1.31) ÷ 2 = 1.58 m',d],['Box size drawn','3.1 × 2.9 × 5.8 m',a],['Box size, as built',null,u]
  ],'The sources in one box form two banks of four. The tangential bank crosses the plasma twice.');
  sheet('nbi','Injector box',[['Inside','Magnets, ion dumps, calorimeter and cryopumps','S14'],['Drawn','Outside only',a]],'Ions that stay charged are bent into dumps. Only neutral atoms reach the torus.');
  sheet('nbi','Box ribs',[['Number drawn','4',a]],'Outside stiffeners.');
  sheet('nbi','Support frame',[['Shape drawn','Four legs and a base',a]],'The real stand is not in the sources opened here.');
  sheet('nbi','Beam duct',[['Scrapers','In the duct, not drawn','S14'],['Path drawn','Port, valve, box',a]],'The duct turns from the port to the slanted beam line.');
  sheet('nbi','Rotary valve',[['Position','Between port and box','S14'],['Size drawn','1.3 m across',a]],'It closes the box off from the torus.');
  sheet('nbi','Ion sources',[['Type','Positive ion neutral injector (PINI)','S14'],['Beam holes per source','262','S14'],['Power per source','2.0 to 2.3 MW','S14'],['Tilt drawn','±2.7° and ±8.1°',a]],'Each source makes ions, accelerates them and neutralises them in a gas tube.');
  sheet('nbi','Source insulators',[['Size drawn','0.56 m across',a]],'They hold off the 125 kV between the source and the box.');

  part('icrh','Ion cyclotron antennas (A2)','heating',4,'#aa8045','Radio waves from these antennas heat the ions at the rate they circle the field lines.',[
    ['Antennas','4 of type A2','S15'],['Straps per antenna','4','S15'],['Positions','Between octants 1-2, 2-3, 5-6 and 6-7','S14'],['Frequency','23 to 57 MHz','S15'],['Frequency, other source','25 to 56 MHz','S2'],
    ['Power, current page','10 MW','S19'],['Highest power, 1990, earlier A1 antennas','22 MW',['S2','S15','S1']],['Total antenna area','About 9 m²','S15'],['Drawn area','4 × 1.4 × 1.6 = 9.0 m²',d]
  ],'A fifth antenna, the ITER-like antenna, was added in a main port. Its octant is not in the sources opened here, so it is not drawn.');
  sheet('icrh','Faraday screen',[['Bars drawn','46 rows',a]],'The bars let the wave through and shield the straps from the plasma.');
  sheet('icrh','Current straps',[['Number','4 per antenna','S15'],['Width drawn','20 cm',a]],'Alternating current in the straps launches the wave.');
  sheet('icrh','Antenna housing',[['Shape drawn','Simplified box',a]],'Feed lines behind the housing are left out.');

  part('lh','Lower hybrid launcher','heating',1,'#8a7350','A stack of waveguides that sends microwaves into the plasma edge to drive current.',[
    ['Position','Octant 3','S14'],['Power, 40-year review','6 MW','S2'],['Power coupled, 1995','7.3 MW','S25'],['Frequency, 40-year review','3.45 GHz','S2'],['Frequency, 1995 paper','3.7 GHz','S25'],['Grill pattern drawn','8 × 12 openings',a],['Launcher size',null,u]
  ],'Two sources disagree on the frequency and the power, so both are listed. The review also lists a field of 3.45 T in the same table.');
  sheet('lh','Waveguide grill',[['Pattern drawn','Illustrative',a]],'The open ends face the plasma.');
  sheet('lh','Waveguide stack',[['Drawn','One solid block',a]],'The real launcher is a bundle of thin guides.');
  sheet('lh','Launcher frame',[['Material','Beryllium tiles','S11'],['Shape drawn','Simplified',a]],'The frame protects the grill edges.');

  const JOINS=[
    ['plasma','divertor','Particles that leave the edge follow field lines to the tungsten tiles.','S16'],
    ['plasma','limiters','The limiters define the edge when the plasma has no X-point.','S10'],
    ['plasma','dump','A plasma that moves upwards ends on the dump plates.','S12'],
    ['plasma','tf','The main field holds the charged particles around the ring.','S1'],
    ['plasma','pf','The ring coils shape and position the plasma.','S1'],
    ['plasma','core','The plasma is the secondary winding of the transformer.','S1'],
    ['p1','core','The primary coil surrounds the centre column.','S1'],
    ['p1','structure','The inner cylinder stands around the primary coil.','S3'],
    ['nbi','plasma','Neutral atoms cross the field and heat the plasma.','S14'],
    ['icrh','plasma','Waves cross the gap between antenna and plasma.','S15'],
    ['lh','plasma','Microwaves enter at the outer edge.','S14'],
    ['nbi','ports','Each beam line ends at a main port. The joint drawn is illustrative.',['S14',a]],
    ['lh','ports','The launcher passes through the main port of octant 3.',['S14',a]],
    ['icrh','limiters','Outer limiters stand beside the antennas and protect them.',a],
    ['icrh','vessel','The antennas hang on the outer wall between the main ports.','S14'],
    ['ports','vessel','The ducts leave the double wall between two coils.',a],
    ['vessel','tf','The D coils surround the vessel without touching it.','S1'],
    ['limiters','vessel','Support beams carry the tiles on the vessel wall.','S11'],
    ['cladding','limiters','The panels sit back between the inner limiters.','S11'],
    ['cladding','vessel','The panels cover the inner wall.','S10'],
    ['dump','vessel','Carrier beams hold the tiles under the roof.','S12'],
    ['divertor','vessel','The base rests in the lower part of the vessel. The mount is not drawn.',a],
    ['divertor','divCoils','The coils lie around and below the tiles.','S5'],
    ['divCoils','vessel','The coils sit inside the vacuum in closed cases.','S9'],
    ['structure','tf','Collars and shell hold the coils against twisting.','S3'],
    ['structure','core','The inner collars also carry magnetic flux. The columns drawn are illustrative.',['S3',a]],
    ['pf','structure','The ring coils are drawn on blocks fixed to the structure.',a],
    ['efcc','core','The coils pass around the return limbs in the model.',a]
  ].map(([x,y,n,tag])=>{for(const p of PARTS)if([x,y].includes(p.id))p.connects.push(p.id===x?y:x);return [x,y,n,[].concat(tag)]});

  const ORDER={
    divertor:{tag:a,steps:[
      {subs:['Tile 5 lamellae'],say:'Lift the tungsten stacks of tile 5'},
      {subs:['Tile 5 carrier'],say:'Lift the Inconel wedge that carries them'},
      {subs:['Tile 4','Tile 6'],say:'Take off the floor tiles'},
      {subs:['Tile 3','Tiles 7 and 8'],say:'Free the vertical targets'},
      {subs:['Tiles 0 and 1','Tiles B and C'],say:'Take off the upper shelves'}
    ]},
    ports:{tag:a,steps:[
      {subs:['Nuts'],say:'Take the nuts off on the vessel side'},
      {subs:['Bolts'],say:'Draw the bolts out along the port'},
      {subs:['Cover plate'],say:'Pull the cover clear'},
      {subs:['Gasket'],say:'Lift the seal off the flange'}
    ]},
    icrh:{tag:a,steps:[
      {subs:['Faraday screen'],say:'Move the screen towards the plasma'},
      {subs:['Current straps'],say:'See the four straps behind it'}
    ]}
  };

  const GLOSSARY=[
    ['Divertor','The lower part of the chamber, where heat and particles leave the plasma.'],
    ['Limiter','A raised part of the wall that the plasma touches first.'],
    ['Octant','One eighth of the machine, 45 degrees wide. JET counts octants anticlockwise from above.'],
    ['Toroidal','Along the ring, the long way around.'],
    ['Poloidal','Around the cross-section, the short way.'],
    ['X-point','The place where field lines cross, just above the divertor.'],
    ['Strike point','Where the edge of the plasma meets a divertor tile.'],
    ['Lamella','One thin tungsten slice of tile 5.',/\blamellae?\b/i],
    ['Pancake','A flat spiral of conductor. Two of them make one toroidal coil.'],
    ['Tangency radius','The closest distance between a beam and the machine axis.',/\btangency radi(?:us|i)\b/i],
    ['Flange','A flat rim that joins two parts and carries the seal.'],
    ['D-T','Deuterium and tritium, the two fuels that fuse most easily.',/\bD-T\b/]
  ].map(([term,def,match])=>({id:term.toLowerCase().replace(/ /g,'-'),term,def,match:match||new RegExp('\\b'+term+'s?\\b','i')}));

  const NOT_DRAWN=[
    ['ITER-like antenna','A compact antenna in a main port. Its octant was not found.','S15'],
    ['Pellet injector','At octant 2. No outline was found.','S14'],
    ['Shattered pellet injector','One vertical unit with three barrels, at octant 1. No outline was found.',['S24','S4']],
    ['Pumps and gas lines','Two cryopumps sit at the divertor. Their shape is not drawn.','S1'],
    ['Diagnostics','About 100 instruments. Positions are only partly published.','S19'],
    ['Saddle coils and their beryllium covers','No count or position was found.','S11'],
    ['Lower vertical ports, bus bars and platforms','Left out so that the machine stays readable.',a],
    ['Building, shielding and remote handling arms','Outside this model.',a]
  ];

  // The own points match the drawn wall. The 1991 point belongs to an earlier machine state and is labelled so.
  const LAWSON={
    lead:'A power plant needs hot, dense plasma that keeps its heat. The triple product combines the three in one number.',
    t:[1,100],n:[1e18,1e23],
    curve:{name:'Ignition line, D-T',label:['D-T ignition',17,1.35e22],what:'Our own calculation for a clean half and half D-T plasma with equal temperatures and bremsstrahlung losses. Lowest at 3.0 × 10²¹ near 14 keV',tag:d,points:[[4.6,3.64e22],[5,1.64e22],[6,7.55e21],[7,5.26e21],[8,4.24e21],[10,3.35e21],[12,3.04e21],[14,2.95e21],[17,3.04e21],[20,3.28e21],[25,3.9e21],[30,4.74e21],[40,7.03e21],[50,1.02e22],[70,1.94e22],[100,4.22e22]]},
    points:[
      {name:'JET 2021',what:'D-T, shot 99972, 21 December 2021, ITER-like wall',t:11,n:2.2e20,tag:'S17',kind:'own',at:[9,12,'start']},
      {name:'JET 2023',what:'D-T, shot 104600, 9 October 2023, ITER-like wall',t:7,n:1.4e20,tag:'S17',kind:'own',at:[-9,-7,'end']},
      {name:'JET 1991',what:'Shot 26087, 2 November 1991, before the divertor and this wall',t:18.6,n:6.1e20,tag:'S17',kind:'ref',at:[-8,-4,'end']},
      {name:'EAST',what:'2015, shot 56933, tokamak',t:2.1,n:9.6e18,tag:'S17',kind:'ref'},
      {name:'W7-X',what:'2017, stellarator',t:3.5,n:6.2e19,tag:'S17',kind:'ref',at:[0,17,'middle']},
      {name:'TFTR',what:'1995, shot 83546, tokamak',t:43,n:7.9e20,tag:'S17',kind:'ref',at:[0,16,'middle']}],
    notes:[
      ['All values use the central ion temperature and density from table I of the paper. For shot 99972: 8.5 × 10¹⁹ × 11 × 0.23 = 2.2 × 10²⁰.',['S17']],
      ['The highest JET value, from 1991, was reached before the divertor coils and the ITER-like wall. The paper infers its confinement time from another definition.',['S17']],
      ['The record energy pulses 99971 and 104522 have no row in table I, so they are not plotted.',['S17']]
    ]
  };

  const RUN_LEAD='Follow one pulse of the ITER-like wall period. Each button moves the view to the part that does the work.';
  const RUN=[
    {title:'Charge the magnets',text:'Two flywheel generators and the grid feed the coils. The toroidal field comes up first.',tags:['S1','S20'],go:'part',part:'tf',parts:['tf']},
    {title:'Swing the transformer',text:'The primary coil carries up to 40 kA. Its changing flux drives a voltage around the ring.',tags:['S20'],go:'part',part:'p1',parts:['p1','core']},
    {title:'Start the plasma',text:'Gas enters just before breakdown, which happens at 40 s on the pulse clock.',tags:['S1','S20'],go:'home',parts:['plasma']},
    {title:'Form the X-point',text:'The poloidal and divertor coils shape the plasma, and the exhaust moves to the tungsten tiles.',tags:['S20'],go:'part',part:'divCoils',piece:'D2',parts:['divCoils','divertor']},
    {title:'Heat it',text:'Beams from octants 4 and 8 give most of the power. Ion cyclotron waves add to it.',tags:['S14'],go:'part',part:'nbi',parts:['nbi','icrh']},
    {title:'Take the heat',text:'Tile 5 has no cooling water. Its tungsten slices store the heat and cool between pulses.',tags:['S16'],go:'example',parts:['divertor']}
  ];
  const HISTORY=[
    ['1977','Culham is chosen as the site in October. Construction work begins.',['S1','S2']],
    ['25 June 1983','First plasma: hydrogen, 19 kA for 50 ms.',['S2']],
    ['9 April 1984','Official opening.',['S1','S23']],
    ['9 November 1991','First experiment with real D-T fuel. Shot 26148 reached 1.7 MW of fusion power and a gain of 0.12.',['S17','S23']],
    ['1992 to 1994','The pumped divertor and its coils are fitted inside the vessel.',['S2']],
    ['31 October 1997','First full D-T campaign (DTE1). Shot 42976 reached 16 MW and a gain of 0.63, with the earlier carbon wall.',['S17']],
    ['2009 to 2011','The ITER-like wall goes in, almost entirely by remote handling: beryllium in the main chamber, tungsten in the divertor.',['S2','S10']],
    ['21 December 2021','Second D-T campaign (DTE2). Shot 99971 gave 59 MJ, a gain of 0.33, at 2.5 MA and 3.86 T.',['S17','S14']],
    ['3 October 2023','Third D-T campaign (DTE3). Shot 104522 gave 69 MJ, a gain of 0.37. EUROfusion gives 69.26 MJ from 0.21 mg of fuel.',['S17','S21','S22']],
    ['18 December 2023','Last plasma. The operator gives pulse number 105,842. A 2025 review says 105,929.',['S18','S2']],
    ['Since 2024','Decommissioning and reuse, planned to about 2040.',['S18']]
  ];
  const RUN_NOTES=[
    ['Gain here is fusion power divided by the heating power that crosses the vessel boundary. The 1990s values are taken at peak fusion power. The 2021 value is a 5 s average and the 2023 value a 3 s average.',['S17']],
    ['Sources differ on the length of the 2023 record: five seconds or six seconds.',['S21','S22']]
  ];

  const INSTALL={
    machine:'JET',status:'Reference only',rev:'Study R1',date:'2026-12-24',config:'ITER-like wall',
    note:'The joints and the order of the steps are illustrative. Quantities count what is drawn. No installation procedure was found in the sources opened here.',
    gaps:{
      any:[['Fasteners','Size, grade, number and torque'],['Lifting','Weight, lifting points and clearances'],['Procedure','Approved sequence and acceptance criteria']],
      ports:[['Seal','Seal type, material and replacement rule'],['Fasteners','Thread, grade and torque'],['Acceptance','Leak test and limit']],
      divertor:[['Fasteners','Size, grade, number and torque'],['Remote handling','Tool interfaces and tile fixing points'],['Procedure','Approved sequence and beryllium and tritium controls']],
      icrh:[['Fasteners','Size, grade, number and torque'],['Feed lines','Connection type and vacuum seal'],['Procedure','Approved sequence and acceptance criteria']]
    }
  };
  const VESSEL_VIEW={label:'Vacuum vessel',parts:['vessel']};
  const IDENTITY={
    name:'JET',model:'ITER-like wall',kind:'Tokamak · Joint European Torus',place:'Culham, United Kingdom',
    intro:'The Joint European Torus ran from 1983 to 2023. It fused deuterium and tritium in 1991, 1997, 2021 and 2023, with a short trace tritium campaign in 2003. This model shows one state: the ITER-like wall fitted by 2011, as used in the D-T campaigns of 2021 and 2023. Values from other periods are marked.',
    tags:['S2','S17','S18'],drawing:'-840 -760 1680 1520',
    line:'JET with the ITER-like wall, as used in the last D-T campaigns.',
    schematic:'Coil, wall and vessel positions were read off published figures. Ports, supports, injector boxes and fasteners are illustrative.'
  };
  const EXAMPLE={part:'divertor',button:'Take the divertor apart'};
  const spec=(id,key)=>PARTS.find(p=>p.id===id).specs.find(r=>r[0]===key);
  const HEADLINE=[['plasma','Major radius','Major radius'],['tf','Field, 2021 and 2023 record pulses','Record pulse field'],['plasma','Record fusion energy','Record energy'],['core','Weight, 1981 and 2007','Iron core']]
    .map(([id,key,label])=>[label,spec(id,key)[1],spec(id,key)[2]]);
  const HISTORY_TITLE='History and D-T records';
  const HELP=[['Take the divertor apart','Inspect the divertor and press Take apart, or use the link beside the machine name. The arrows beside All go through the steps. Click a tile to read its sheet.']];
  root.MACHINE_DOCS={VESSEL_VIEW,IDENTITY,EXAMPLE,HEADLINE,RUN_LEAD,RUN,HISTORY,HISTORY_TITLE,HELP,RUN_NOTES,SOURCES,GROUPS,PARTS,JOINS,ORDER,SUBMAP,SUBDOCS,GLOSSARY,NOT_DRAWN,LAWSON,INSTALL};
})(globalThis);
