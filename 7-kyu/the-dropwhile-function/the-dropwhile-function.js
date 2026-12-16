 
function dropWhile(arr, prd) {
  let i = 0;
  while (i < arr.length && prd(arr[i])) i++;
  return arr.slice(i);
}