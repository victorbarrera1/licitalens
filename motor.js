"use strict";
function demo() {
  const rows = [];
  const regions = ["Biobío","Valparaíso","Metropolitana"];
  const categories = ["Informática","Mobiliario","Aseo"];
  for (let month=0; month<12; month++) {
    regions.forEach((region,r)=>categories.forEach((category,c)=>{
      for (let b=0; b<2; b++) {
        const buyer = (b ? "Escuela " : "Centro ") + ["Delta","Faro","Sur"][r];
        const count = (month*7+r*3+c*2+b+Math.floor(month/3))%5;
        for (let i=0; i<count; i++) {
          const base = [470000,320000,90000][c];
          const amount = base*(1+(month+r+b+i)%4)*(month===11 || month===2 ? 2 : 1);
          rows.push({month,region,category,buyer,amount});
        }
      }
    }));
  }
  return rows;
}

// K-means 1D con dos centroides inicializados en los extremos.
function highMonths(values) {
  let low=Math.min(...values), high=Math.max(...values);
  if (low===high) return [];
  for (let i=0;i<50;i++) {
    const split=(low+high)/2;
    const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
    low=mean(values.filter(v=>v<=split));
    high=mean(values.filter(v=>v>split));
    if (split===(low+high)/2) break;
  }
  return values.flatMap((v,i)=>v>(low+high)/2 ? [i] : []);
}

function analyze(rows,filters={}) {
  const months=Array(12).fill(0);
  const groups={category:new Map(),region:new Map(),buyer:new Map()};
  let total=0,count=0;
  for (const row of rows) {
    if (Object.entries(filters).some(([key,value])=>value && row[key]!==value)) continue;
    total+=row.amount;
    count++;
    months[row.month]+=row.amount;
    for (const [key,map] of Object.entries(groups)) {
      const name=row[key];
      if (!map.has(name)) map.set(name,{name,sum:0,n:0,active:new Set()});
      const item=map.get(name);
      item.sum+=row.amount;
      item.n++;
      item.active.add(row.month);
    }
  }
  const rank=key=>Array.from(groups[key].values()).sort((a,b)=>b.sum-a.sum);
  return {total,count,months,rank,high:highMonths(months)};
}
if (typeof module!=="undefined") module.exports={demo,analyze,highMonths};
