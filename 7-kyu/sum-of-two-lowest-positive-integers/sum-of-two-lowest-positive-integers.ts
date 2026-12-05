export function sumTwoSmallestNumbers(nums:Array<number>):number {  
  return nums.sort((a,b) => a-b).slice(0,2).reduce((a,el) => a + el, 0);
}