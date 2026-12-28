 
function SortedList() {
  this.length = 0;
  this.list = [];
}
​
SortedList.prototype.add = function (val) {
  let l = 0, h = this.length;
  while (l < h) {
    const m = (l + h) >>> 1;
    if (this.list[m] < val) l = m + 1;
    else h = m;
  }
  this.list.splice(l, 0, val);
  this.length++;
};
​
SortedList.prototype.get = function (i) {
  return this.list[i];
};