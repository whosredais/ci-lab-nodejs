const { test } = require('node:test');
const assert = require('node:assert/strict');
const { add, multiply } = require('./index.js');

test('add(2, 3) doit retourner 5', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('multiply(4, 5) doit retourner 20', () => {
  assert.strictEqual(multiply(4, 5), 20);
});
