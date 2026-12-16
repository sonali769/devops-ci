const { test } = require('node:test');
const assert = require('node:assert');
const { add } = require('./app');

test('addition test', () => {
    assert.strictEqual(add(10, 20), 30);
});
