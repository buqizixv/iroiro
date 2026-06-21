import chalk from 'chalk'
import { getColors, colors } from './index'

const input = (process.argv[2] || '').trim().toLocaleLowerCase()
const parsedLimit = Number(process.argv[3])
const limit = Number.isNaN(parsedLimit) ? (input ? 15 : -1) : parsedLimit

let items = input ? getColors(input) : colors

if (!isNaN(limit) && limit > 0)
  items = items.slice(0, limit)

console.log()
items
  .forEach((i) => {
    console.log(
      chalk
        .bgHex(i.value)
        .hex(i.lightness > 0.5 ? '#000000' : '#ffffff')(
          `  ${i.value}  ${i.romanized.padEnd(6, ' ')}  ${i.name}  `,
        ),
    )
  })
console.log()
