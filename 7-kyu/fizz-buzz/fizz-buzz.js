 
const fb = n => {
  return !(n % 15) ? 'FizzBuzz' :
         !(n %  5) ? 'Buzz'     :
         !(n %  3) ? 'Fizz'     : n;
}
​
function fizzbuzz(n){
  const res = [];
  for (let i = 1 ; i <= n ; i++) res.push(fb(i));
  return res;
}
​