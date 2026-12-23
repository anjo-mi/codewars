 
function flipPairs(xs) {
  for (let i = 0 , j = i + 1 ; j < xs.length ; i+=2, j+=2){
    if ( ( (i/2) % 2 ) ) continue;
    [ xs[i] , xs[j] ] = [ xs[j] , xs[i] ];
  }
  return xs;
}