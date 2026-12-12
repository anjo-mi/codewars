 
function bubblesortOnce(a) {
  if (!a.length) return [];
  const res = []
  let keep = a[0];
  for (const el of a.slice(1)){
    const next = Math.min(keep,el);
    keep = Math.max(keep,el);
    res.push(next);
  }
  res.push(keep);
  return res;
}