 
function bucketize(arr) {
  const totals = arr.reduce((a,el) => {
    a[el] = (a[el] || 0) + 1;
    return a;
  }, {});
  const map = new Map();
  for (const count in totals){
    if (map.has(totals[count])) {
      const curr = map.get(totals[count]);
      curr.push(+count);
      map.set(totals[count], curr);
    }
    else map.set(totals[count], [+count]);
  }
  const res = [];
  for (let i = -1 ; i < arr.length ; i++){
    res[i+1] = map.get(i+1) || null;
  }
  return res;
}