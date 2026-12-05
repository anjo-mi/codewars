export function interlockable(a: bigint, b: bigint): boolean {
  const bina = a.toString(2).split('').reverse().join('');
  const binb = b.toString(2).split('').reverse().join('');
  for (let i = 0 ; i < Math.min(bina.length,binb.length) ; i++){
    if (bina[i] === '1' && binb[i] === '1') return false;
  }
  return true;
}