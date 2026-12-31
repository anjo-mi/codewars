 
function kira(a, b, c) {
  let max = 0;
  for (let i = 0 ; i < a.length ; i++){
    const rem = a[i] % b[i];
    max = Math.max(rem,max);
  }
  return max % 2 ? c.toUpperCase() : c.toLowerCase();
}