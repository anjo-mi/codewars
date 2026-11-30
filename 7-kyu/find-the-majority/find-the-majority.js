 
function majority(arr) {
  if (!arr.length) return null;
  const totals = arr.reduce((a,el) => {
    a[el] = (a[el] || 0) + 1;
    return a;
  },{});
  let duped = false;
  let max = 0;
  let res = '';
  for (const char in totals){
    if (totals[char] === max) duped = true;
    else if (totals[char] > max){
      max = totals[char];
      duped = false;
      res = char;
    }
  }
  return duped ? null : res;
}