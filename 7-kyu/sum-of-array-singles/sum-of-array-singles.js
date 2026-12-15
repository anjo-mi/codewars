 
function repeats(arr){
  const set = new Set();
  let res = 0;
  for (const el of arr){
    if (set.has(el)) res -= el;
    else{
      set.add(el);
      res += el;
    }
  }
  return res;
};