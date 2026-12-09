 
const someButNotAll = (seq,pred) => {
  let pos = false,
      neg = false;
  for (const char of seq){
    if (pred(char)) pos = true;
    else neg = true;
  }
  return pos && neg;
}