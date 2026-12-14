 
const open: Record<string,string> = { '{':'}' , '[':']' , '(':')'  };
const close:Record<string,string> = { '}':'{' , ']':'[' , ')':'('  };
​
export function validBraces(braces: string): boolean {
  const stack:string[] = [];
  for (const br of braces){
    if (br in open) stack.push(br);
    else if (stack.pop() !== close[br]) return false;
  }
  return !stack.length;
}