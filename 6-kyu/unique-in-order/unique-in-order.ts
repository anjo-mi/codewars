 
export function uniqueInOrder (it: string | (string | number)[]):(string | number)[] {
  const res:any[] = [];
  for (const el of it) if (el !== res[res.length-1]) res.push(el);
  return res;
};
​