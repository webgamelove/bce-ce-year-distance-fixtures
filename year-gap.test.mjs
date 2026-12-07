import assert from 'node:assert/strict';
import test from 'node:test';

import { yearsApart } from './year-gap.mjs';

const bce = (year) => ({ era: 'BCE', year });
const ce = (year) => ({ era: 'CE', year });

test('cross-era distances skip the missing year zero', () => {
  assert.equal(yearsApart(bce(1), ce(1)), 1);
  assert.equal(yearsApart(bce(7), ce(4)), 10);
  assert.equal(yearsApart(ce(4), bce(7)), 10);
});

test('same-era distances use ordinary subtraction, including identical years', () => {
  assert.equal(yearsApart(bce(17), bce(5)), 12);
  assert.equal(yearsApart(ce(25), ce(29)), 4);
  assert.equal(yearsApart(ce(9), ce(9)), 0);
});

test('rejects invalid year numbers and unknown era labels', () => {
  for (const year of [0, -2, 1.5, NaN, Infinity, '3', Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => yearsApart(bce(year), ce(1)), RangeError);
  }
  assert.throws(() => yearsApart({ era: 'unknown', year: 3 }, ce(1)), RangeError);
});

test('reports when valid inputs would yield an unsafe distance', () => {
  const largest = Number.MAX_SAFE_INTEGER;
  assert.equal(yearsApart(bce(1), ce(largest)), largest);
  assert.throws(() => yearsApart(bce(2), ce(largest)), /safe integer/);
});
