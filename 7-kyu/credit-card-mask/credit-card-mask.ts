 
export function maskify(cc: string): string {
  const end = cc.slice(-4);
  return '#'.repeat(cc.length - end.length) + end;
}