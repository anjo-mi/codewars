 
function solve(a,b){
  const totals = a.reduce((acc,el) => {
    acc[el] = (acc[el] || 0) + 1;
    return acc;
  }, {})
  return b.map(el => totals[el] ?? 0);
}