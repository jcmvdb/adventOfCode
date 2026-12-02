// roygbv roygbv
console.log("Advent of Code 2026 Day 2, Puzzle 2:")

const fs = require('fs')
// const input = fs.readFileSync('../../2026_2_example_data.txt', 'utf8')
const input = fs.readFileSync('../../2026_2_data.txt', 'utf8')


const stepMatrix = {
    'r': {'r': 6, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5},
    'o': {'r': 5, 'o': 6, 'y': 1, 'g': 2, 'b': 3, 'v': 4},
    'y': {'r': 4, 'o': 5, 'y': 6, 'g': 1, 'b': 2, 'v': 3},
    'g': {'r': 3, 'o': 4, 'y': 5, 'g': 6, 'b': 1, 'v': 2},
    'b': {'r': 2, 'o': 3, 'y': 4, 'g': 5, 'b': 6, 'v': 1},
    'v': {'r': 1, 'o': 2, 'y': 3, 'g': 4, 'b': 5, 'v': 6},
}

// let colours = {'o': 0, 'y': 0, 'g': 0, 'b': 0, 'v': 0, 'r': 0}
const colours = {'r': 0, 'v': 0, 'b': 0, 'g': 0, 'y': 0, 'o': 0}

let colourString = "";

for (let i = 0; i < input.length; i++) {
    colours[input[i]] += 1;

}
for (const [key, value] of Object.entries(colours)) {
    while (colours[key] > 0) {
        colourString += key;
        colours[key] -= 1;
    }
}

let startLetter = "r"
let checkLetter = ""
let result = 0;

for (let i = 0; i < colourString.length; i++) {
    checkLetter = colourString[i]
    result += stepMatrix[startLetter][checkLetter]
    startLetter = colourString[i]
}

console.log(`Result: ${result}`)