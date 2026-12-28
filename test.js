const {test}=require("node:test");
const assert=require("node:assert/strict");
const {demo,analyze,highMonths}=require("./motor");
test("órdenes repetidas en un mes y ranking",()=>{
  const rows=[10,20,40].map((amount,i)=>({month:1,amount,buyer:i<2?"A":"B",category:"X",region:"Y"}));
  const a=analyze(rows);
  assert.equal(a.total,70);
  assert.equal(a.months[1],70);
  assert.deepEqual(a.rank("buyer").map(x=>[x.name,x.sum,x.n,x.active.size]),[["B",40,1,1],["A",30,2,1]]);
});
test("filtros combinados y conservación del monto",()=>{
  const a=analyze(demo(),{category:"Informática",region:"Biobío"});
  assert.equal(a.count,47);
  assert.equal(a.total,59690000);
  for(const k of ["category","region","buyer"]) assert.equal(a.rank(k).reduce((s,x)=>s+x.sum,0),a.total);
  assert.equal(analyze(demo(),{buyer:"Centro Faro",region:"Biobío"}).count,0);
});
test("grupos, empates y serie constante",()=>{
  assert.deepEqual(highMonths([1,1,8,9]),[2,3]);
  assert.deepEqual(highMonths([3,3]),[]);
  assert.deepEqual(analyze(demo()).high,[2,11]);
});
