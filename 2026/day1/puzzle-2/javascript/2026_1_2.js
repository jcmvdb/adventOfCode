console.log("Advent of Code 2026 Day 1, Puzzle 1:")

// Read the data.txt file
const fs = require('fs');
const file = "../../2026_1_data.txt";
const input = fs.readFileSync(file, 'utf8');

// Get all separate lines
const lines = input.trim().split(/\r?\n/);

class adventOfCodeDay1 {
    constructor() {
        this.listOfNumbers = {}
        this.biggestNumber = 0;
        this.SecondBiggestNumber = 0;
        this.thirdBiggestNumber = 0;
    }

    add(number)
    {
        if (this.listOfNumbers[number] > 0) {
            this.listOfNumbers[number] += 1;
        } else {
            this.listOfNumbers[number] = 1;
        }
    }

    getBiggestnumbers() {
        let maxValue = 0;
        let returnKey = "";
        console.log(this.listOfNumbers);
        for (const [key, value] of Object.entries(this.listOfNumbers)) {
            if (value > maxValue) {
                maxValue = value;
                returnKey = key;
            }
        }
        delete this.listOfNumbers[returnKey];
        return returnKey;
    }

    getLowestNumber() {
        let minValue = Number.MAX_VALUE;
        let returnKey
        for (const [key, value] of Object.entries(this.listOfNumbers)) {
            if (value < minValue) {
                minValue = value;
                returnKey = key;
            }
        }

        delete this.listOfNumbers[returnKey];
        return returnKey;
    }
}

const number = new adventOfCodeDay1();

lines.forEach(line => {
    number.add(line);
});


numberOne = parseInt(number.getLowestNumber())
numberTwo = parseInt(number.getLowestNumber())
numberThree = parseInt(number.getLowestNumber())

console.log(`The three smallest numbers are ${numberOne}, ${numberTwo}, and ${numberThree}.`)
console.log(`The sum of these numbers is ${numberOne * numberTwo * numberThree}.`)

console.log(`-----------------------`)
console.log(Number.MAX_VALUE)