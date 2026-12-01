 
function removeDuplication(arr){
  const totals = arr.reduce((a,el) => {
    a[el] = (a[el] || 0) + 1;
    return a;
  }, {});
  return arr.filter(el => totals[el] === 1);
}
​