 
export function averages(nums: number[] | null): number[] {
  const res:number[] = [];
  if (!nums) return res;
  for (let i = 0 ; i < nums.length - 1 ; i++){
    res.push( ( nums[i] + nums[i+1] ) / 2 );
  }
  return res;
}