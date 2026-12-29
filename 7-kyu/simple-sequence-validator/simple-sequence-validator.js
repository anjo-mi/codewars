 
function validateSequence(x) {
  const diff = x[1] - x[0];
  for (let i = 0 ; i < x.length - 1 ; i++){
    if (x[i + 1] - x[i] !== diff) return false;
  }
  return true;
}