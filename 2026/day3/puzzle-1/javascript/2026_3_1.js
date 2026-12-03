console.log("Advent of Code 2026 Day 3, Puzzle 1:")

const fs = require('fs')
// const input = fs.readFileSync('../../2026_3_example_data.txt', 'utf8')
const input = fs.readFileSync('../../2026_3_data.txt', 'utf8')

const lines = input.trim().split(/\r?\n/);

let totalSquares = 0;

for (let row = 0; row < lines.length - 1; row++) {
    for (let column = 0; column < lines[row].length - 1; column++) {
        if (lines[row][column] === "#") {
            const oldRow = row;
            const oldColumn = column;

            row += 1;
            column += 1;

            while (row < lines.length && column < lines[row].length) {
                if (lines[row][column] === "#") {
                    if (lines[row][oldColumn] === "#" && lines[oldRow][column] === "#") {
                        totalSquares += 1;
                    }
                }
                row += 1;
                column += 1;
            }

            row = oldRow;
            column = oldColumn;
        }
    }
}

console.log(`Result: ${totalSquares}`)