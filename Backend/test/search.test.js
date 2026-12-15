const assert = require('assert');
const { escapeRegex } = require('../utils/search');

const cases = [
  ['Toyota', 'Toyota'],
  ['Toyota.', 'Toyota\\.'],
  ['A+B', 'A\\+B'],
  ['(Honda)', '\\(Honda\\)'],
  ['car[123]', 'car\\[123\\]'],
  ['.*', '\\.\\*'],
  ['C:\\Cars', 'C:\\\\Cars']
];

for (const [input, expected] of cases) {
  assert.strictEqual(escapeRegex(input), expected);
}

console.log(`${cases.length} search escaping tests passed.`);
