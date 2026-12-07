function yearPosition({ era, year }) {
  if (!Number.isSafeInteger(year) || year < 1) {
    throw new RangeError('A historical year must be a positive safe integer');
  }
  if (era === 'CE') return year;
  if (era === 'BCE') return 1 - year;
  throw new RangeError('Expected a BCE or CE era label');
}

export function yearsApart(first, second) {
  const distance = Math.abs(yearPosition(first) - yearPosition(second));
  if (!Number.isSafeInteger(distance)) {
    throw new RangeError('The year gap exceeds JavaScript safe integer precision');
  }
  return distance;
}
