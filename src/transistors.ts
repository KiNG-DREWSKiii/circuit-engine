/** Simplified DC teaching models, not SPICE device models. */
export function bjt(vcc:number, vb:number, rb:number, rc:number, beta:number, vbe:number, vcesat:number){
 if (![vcc,vb,rb,rc,beta,vbe,vcesat].every(Number.isFinite)||vcc<0||vb<0||rb<=0||rc<=0||beta<=0||vbe<=0||vcesat<0||vcesat>=vcc) throw Error('Use nonnegative supplies, positive resistances, β and VBE, and VCE(sat) below VCC.');
 const ib=Math.max(0,(vb-vbe)/rb), ideal=beta*ib, limit=(vcc-vcesat)/rc;
 const region=ib===0?'cutoff':ideal>=limit?'saturation':'forward active';
 const ic=region==='cutoff'?0:Math.min(ideal,limit),vce=vcc-ic*rc;
 return {ib,ic,vce,region,limit};
}
export function mosfet(vdd:number,vg:number,rd:number,vt:number,k:number){
 if(![vdd,vg,rd,vt,k].every(Number.isFinite)||vdd<0||vg<0||rd<=0||vt<0||k<=0)throw Error('Use nonnegative voltages and positive resistance and k.');
 const overdrive=vg-vt;if(overdrive<=0)return {id:0,vds:vdd,region:'cutoff',overdrive};
 const sat=k*overdrive**2/2, vSat=vdd-rd*sat;
 if(vSat>=overdrive)return {id:sat,vds:vSat,region:'saturation',overdrive};
 // The square-law triode current increases monotonically on 0 ≤ VDS ≤ Vov.
 let lo=0,hi=Math.min(vdd,overdrive);for(let i=0;i<80;i++){const mid=(lo+hi)/2;const residual=(vdd-mid)/rd-k*(overdrive*mid-mid*mid/2);if(residual>0)lo=mid;else hi=mid}const vds=(lo+hi)/2;return {id:(vdd-vds)/rd,vds,region:'triode',overdrive};
}
