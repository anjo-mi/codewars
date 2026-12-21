 
function solve(str,idx){
  if (str[idx] !== '(') return -1;
  const l = [];
  const s = [];
  for (const char of str.slice(idx + 1)){
    if (char === ')'){
      if (!s.length) return idx + l.length + 1;
      s.pop();
    }
    if (char === '(') s.push(char);
    l.push(char);
  }
  return -1;
}