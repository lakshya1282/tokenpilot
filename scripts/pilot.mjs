const [op,a,b,status,...extra]=process.argv.slice(2);
const pct=x=>/^\d+(\.\d+)?$/.test(x)&&Number(x)<=100;
const count=x=>/^\d+$/.test(x)&&Number.isSafeInteger(+x);
let result;
if(op==='plan' && (a==='?'||pct(a)) && pct(b) && status===undefined){
  const h=a==='?'?null:Math.round((Number(a)-Number(b))*1e6)/1e6;
  result={headroomPoints:h,mode:h===null?'eco':h<=0?'pause':h<=15?'eco':'balanced',advisory:true};
}else if(op==='compare' && count(a)&&+a>0&&count(b)&&['pass','fail','unknown'].includes(status)&&!extra.length){
  result=status==='pass'?{savedTokens:a-b,savedPercent:+((a-b)/a*100).toFixed(3),withinTwentyPercent:+b<=Math.floor(a/5)}:{verified:false,checks:status};
}else{
  console.error('Use plan REMAINING_PERCENT_OR_? RESERVE_PERCENT or compare BASELINE_TOKENS ACTUAL_TOKENS pass|fail|unknown');
  process.exit(2);
}
console.log(JSON.stringify(result));
