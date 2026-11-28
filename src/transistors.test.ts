import {bjt,mosfet} from './transistors.ts';
function near(a:number,b:number){if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b)))throw Error(`${a} != ${b}`)}
let q=bjt(12,3.3,100000,1000,100,.7,.2);near(q.ib,.000026);near(q.ic,.0026);near(q.vce,9.4);if(q.region!=='forward active')throw Error('BJT active');if(bjt(12,0,1e5,1e3,100,.7,.2).region!=='cutoff')throw Error('BJT cutoff');q=bjt(12,5,1000,1000,100,.7,.2);if(q.region!=='saturation')throw Error('BJT saturation');near(q.vce,.2);
let m=mosfet(5,2,1000,1,.002);if(m.region!=='saturation')throw Error('MOS saturation');near(m.id,.001);near(m.vds,4);m=mosfet(5,4,1000,1,.002);if(m.region!=='triode')throw Error('MOS triode');near((5-m.vds)/1000,.002*(3*m.vds-m.vds*m.vds/2));if(mosfet(5,.5,1000,1,.002).region!=='cutoff')throw Error('MOS cutoff');let threw=false;try{mosfet(5,2,0,1,.002)}catch{threw=true}if(!threw)throw Error('invalid accepted');console.log('Transistor model checks passed.');
import {loadLines} from './transistors.ts';
const lines=loadLines(12,1000,9.4,.0026,1000);near(lines.dcIntercept,.012);near(lines.rac,500);near(lines.acVoltageIntercept,10.7);near(lines.acCurrentIntercept,.0214);near(lines.dcResidual,0);near(loadLines(12,1000,9.4,.0026,null).rac,1000);
let invalidLoad=false;try{loadLines(12,1000,9.4,.0026,0)}catch{invalidLoad=true}if(!invalidLoad)throw Error('invalid load accepted');
// Divider bias: the Thévenin equivalent must account for current drawn by the base.
const upper=100000, lower=33000, supply=12, vth=supply*lower/(upper+lower), rth=upper*lower/(upper+lower);
const divider=bjt(supply,vth,rth,2200,100,.7,.2);const vb=vth-divider.ib*rth;
near((supply-vb)/upper,vb/lower+divider.ib);near(supply,divider.vce+divider.ic*2200);
const gate=mosfet(supply,vth,2200,2,.001);near((supply-vth)/upper,vth/lower);near(supply,gate.vds+gate.id*2200);
