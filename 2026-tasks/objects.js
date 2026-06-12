function checkAnimal(data) {
  /**
   * This condition will always return 'false'
   * since JavaScript compares objects by reference, not value.ts(2839)
   */
  if (data === { animal: 'кот'}) {
    console.log('#1 это кот');
  } else if (data === { animal: 'все еще кот'}) {
    console.log('#1 я таких животных не знаю');
  }
}

checkAnimal({ animal: 'Кот'}); // 'я таких животных не знаю'

let b = {};
let c;

b.b = 1;
c = b;
c.b = 2;

console.log('#2 ', b.b); // 2
console.log('#2 ', c.b); // 2

let a = {},
    b = { key: 'b'},
    c = { key: 'c' };
  
a[b] = 123;
a[c] = 456;

console.log('#3 ', a[b]); // 456 , потому что { '[object Object]': 456 }

const obj = {
  x: 1,
  y: undefined,
}

console.log('#4 ', obj.length); // 2 (no) // undefined
