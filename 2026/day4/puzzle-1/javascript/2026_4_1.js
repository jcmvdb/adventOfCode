console.log("Advent of Code 2026 Day 4, Puzzle 1:")

const fs = require('fs');
const input = fs.readFileSync('../../2026_4_data.txt', 'utf8');
// const input = fs.readFileSync('../../2026_4_example_data.txt', 'utf8');

// console.log(input)

const lines = input.trim().split(/\r?\n/);

let result = 0;

// Loop over all lines individually
lines.forEach(line => {
    // console.log('-------------------------')
    // console.log(`Line: ${line}`)

    // Only lines without a colour attached to the line are valid.
    if (!line.includes('r') && !line.includes('o') && !line.includes('y') && !line.includes('g') && !line.includes('b') && !line.includes('v')) {
        result += 1;
        return;
    }

    // look at a line with only 2 where one 1 a colour
    if (line.length === 2 && line.includes('?')) {
        result += 1;
        return;
    }

    // Here there are only lines with a colour attached to the line.
    console.log(`line: ${line}`)
});

console.log('-------------------------')
console.log(`Result: ${result}`)