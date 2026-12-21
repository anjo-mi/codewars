 
export function numbersWithDigitInside(x:number, d:number):number[] {
  const res:number[] = [];
  for (let i = 1 ; i <= x ; i++){
    if (i.toString().includes(d.toString())) res.push(i);
  }
  if (!res.length) return [0,0,0];
  const l = res.length;
  const s = res.reduce((a,el) => a + el, 0);
  const p = res.reduce((a,el) => a * el, 1);
  return [l,s,p];
}