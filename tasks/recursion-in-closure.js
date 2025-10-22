function c(n) {
  let result = 0;
  function helper(x) {
    if (x === 0) return result;
    result += x;
    return helper(x - 1);
  }
  return helper(n);
}