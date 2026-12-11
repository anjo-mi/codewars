 
export function to24hourtime(hr: number, min: number, prd: string): string {
  if (hr === 12 && min === 0) return prd === 'am' ? '0000' : '1200';
  if (prd.startsWith('p')) hr += 12;
  return `${(hr === 12 ? '00' : hr === 24 ? '12' : hr % 24).toString().padStart(2,'0')}${min.toString().padStart(2,'0')}`;
}