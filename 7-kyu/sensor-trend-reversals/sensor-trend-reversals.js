 
function countDirectionChanges(rds) {
  if (!rds.length) return 0;
  let changes = 0;
  let i = 0;
  while (rds[i] === rds[i+1]) i++;
  if (rds[i] === rds.length - 1) return 0;
  let dir = rds[i] > rds[i+1] ? false : true;
  for (let j = i ; j < rds.length - 1 ; j++){
    if (rds[j] === rds[j+1]) continue;
    let d = rds[j] > rds[j+1] ? false : true;
    if (dir !== d) changes++;
    dir = d;
  }
  return changes;
}