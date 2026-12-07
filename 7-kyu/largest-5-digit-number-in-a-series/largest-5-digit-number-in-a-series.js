 
function solution(digits,n=5){
  let max = 0;
  for (let i = 0 ; n <= digits.length ; i++, n++){
    max = Math.max(max,+digits.slice(i,n));
  }
  return max;
}