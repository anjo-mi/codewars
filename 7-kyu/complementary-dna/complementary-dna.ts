 
export class Kata {
  static dnaStrand(dna: string):string {
    let res:string = '';
    const map:Record<string,string> = {A:'T',T:'A',G:'C',C:'G'};
    for (const inst of dna) res += map[inst];
    return res;
  }
}