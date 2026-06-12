async function test() {
  console.log('#1 ', 1);
  await Promise.resolve();
  console.log('#1 ', 2);
  await Promise.resolve();
  console.log('#1 ', 3);
}

test();
Promise.resolve().then(() => console.log('#1 ', 4));
queueMicrotask(() => console.log('#1 ', 5))
// 1 2 4 5 3


