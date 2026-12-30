 
function argsToString(args) {
  let res = [];
  for (const el of args){
    if (!Array.isArray(el)) {
      res.push(el);
      continue;
    }
    if (el.length === 1){
      res.push(el[0]);
      continue;
    }
    const flag = `${(el[0].length === 1 ? '-' : '--') + el[0]}`;
    el[0] = flag;
    res.push(...el);
  }
  return res.join(' ');
}