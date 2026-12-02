 
function convert(s) {
  const nums = [9,8,7,6,5,4,3,2,0,1];
  let res = '';
  const map = new Map();
  for (const char of s){
    if (map.has(char.toLowerCase())) res += map.get(char.toLowerCase());
    else{
      map.set(char.toLowerCase(), nums.pop());
      res += map.get(char.toLowerCase());
    }
  }
  return res.length ? +res : 0;
}