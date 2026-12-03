function percent(obtained,total){return total>0?(obtained/total)*100:0}
function letterGrade(pct){if(pct>=85)return "A";if(pct>=70)return "B";if(pct>=60)return "C";if(pct>=50)return "D";return "F"}
function summarise(list){const count=list.length;const average=count?list.reduce((s,r)=>s+percent(r.obtained,r.total),0)/count:0;const best=count?Math.max(...list.map(r=>percent(r.obtained,r.total))):0;const passed=list.filter(r=>percent(r.obtained,r.total)>=50).length;return {count,average,best,passed}}
