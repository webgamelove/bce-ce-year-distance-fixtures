# Count years across the BCE and CE boundary

Historical year labels go from 1 BCE directly to 1 CE. That gap is one year. This independent JavaScript fixture converts each `{ era, year }` pair to an internal position and returns the absolute distance. The conversion assigns position zero to 1 BCE and position one to 1 CE. The input labels use positive whole years and the `BCE` or `CE` era.

Both inputs and the resulting gap must fit in JavaScript's safe integer range. A gap of zero is valid when the two year labels are identical.

## Run the fixture

Use Node.js 18 or newer. From this directory, run:

```sh
node --test year-gap.test.mjs
```

The four tests use synthetic years to cover the era boundary, symmetry when the inputs are swapped, years in the same era, invalid inputs and result overflow.

## Source context

Chartered's public guide asks players to choose BCE or CE when entering a whole year and explains the absence of year zero. This independently written example illustrates the underlying chronology with synthetic inputs. [Chartered gameplay guide](https://charteredgame.net/how-to-play/)
