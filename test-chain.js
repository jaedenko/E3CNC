// Run: node test-chain.js  — extracts chainOpen from e3-cnc.html and checks 4 lines + 4 arcs -> 1 closed loop
const src = require('fs').readFileSync(__dirname + '/e3-cnc.html', 'utf8');
const m = src.match(/function chainOpen[\s\S]*?\n  }\n\n/)[0];
const computeBBox = shapes => { const xs=[],ys=[]; shapes.forEach(s=>s.pointsRaw.forEach(p=>{xs.push(p.x);ys.push(p.y);})); const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys); return {w:maxX-minX,h:maxY-minY}; };
const chainOpen = eval('(' + m.replace('function chainOpen','function') + ')');
const arc = (cx,cy,a0,a1,r=10)=>Array.from({length:9},(_,i)=>{const a=(a0+(a1-a0)*i/8)*Math.PI/180;return {x:cx+r*Math.cos(a),y:cy+r*Math.sin(a)};});
const L=(x0,y0,x1,y1)=>[{x:x0,y:y0},{x:x1,y:y1}];
// shuffled + some reversed, like a real DXF; plate 250x100, r=10 corners, plus an unrelated closed hole
const parts=[arc(240,10,-90,0),L(250,10,250,90),arc(240,90,0,90),L(240,100,10,100).reverse(),arc(10,90,90,180),L(0,90,0,10),arc(10,10,180,270),L(10,0,240,0).reverse()];
const shapes=parts.map((p,i)=>({id:'d'+i,type:'line',pointsRaw:p,closed:false}));
shapes.push({id:'h',type:'circle',pointsRaw:arc(50,50,0,360,5).slice(0,-1),closed:true});
const out=chainOpen(shapes);
console.assert(out.length===2,'expected 2 shapes, got '+out.length);
console.assert(out.filter(s=>s.closed).length===2,'both should be closed');
console.assert(out.find(s=>s.type==='path').pointsRaw.length===36,'outline point count off');
// gap in the outline must stay open
const gap=chainOpen(parts.slice(1).map((p,i)=>({id:'g'+i,type:'line',pointsRaw:p,closed:false})));
console.assert(gap.length===1 && !gap[0].closed,'gapped outline must not close');
console.log('chainOpen OK');
