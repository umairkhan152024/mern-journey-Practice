# TypeScript practice

Nine short lessons, one concept per file. Some files contain a commented-out line that would cause a type error on purpose, to show what TypeScript catches.

| Lesson | Topic |
|--------|-------|
| 01 | Basic types: `string`, `number`, `boolean` |
| 02 | Type inference |
| 03 | Typed arrays |
| 04 | Object types |
| 05 | Interfaces |
| 06 | Function parameter and return types |
| 07 | Optional and default parameters |
| 08 | Union types and narrowing |
| 09 | Literal types |

`index.ts` is a scratch file for trying ideas.

## Run

```bash
npm install
npx tsx lessons/01-basic-types.ts   # run one lesson
npx tsc --noEmit                    # type-check everything
```
