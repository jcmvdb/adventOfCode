console.log("Day 3 code - Puzzle 1");

// Read the file
const fs = require('fs');
const file = '../../data.txt';
const input = fs.readFileSync(file, 'utf8');

function itemExists(array, item) {
    return array.some(innerArray =>
        innerArray.length === item.length &&
        innerArray.every((value, index) => value === item[index])
    );
}

// location = [up/down, left/right]
let locationSanta = [0, 0];
let locationsSanta = [];
let locationSantaBot = [0, 0]
let locationsSantaBot = [[0, 0]]
let locations = [[0, 0]]

let user = 0;

for (let i = 0; i < input.length; i++) {


    if (user === 0) {
        let first = locationSanta[0];
        let second = locationSanta[1];
        if (input[i] === '^') {
            first = locationSanta[0] + 1;
        } else if (input[i] === 'v') {
            first = locationSanta[0] - 1;
        } else if (input[i] === '<') {
            second = locationSanta[1] - 1;
        } else if (input[i] === '>') {
            second = locationSanta[1] + 1;
        }
        locationSanta = [first, second];
        // console.log('location: ', location);
        if (!itemExists(locations, locationSanta)) {
            locations.push(locationSanta);
        }
        user = 1;
    } else if (user === 1) {
        let first = locationSantaBot[0];
        let second = locationSantaBot[1];
        if (input[i] === '^') {
            first = locationSantaBot[0] + 1;
        } else if (input[i] === 'v') {
            first = locationSantaBot[0] - 1;
        } else if (input[i] === '<') {
            second = locationSantaBot[1] - 1;
        } else if (input[i] === '>') {
            second = locationSantaBot[1] + 1;
        }
        locationSantaBot = [first, second];
        // console.log('location: ', location);
        if (!itemExists(locations, locationSantaBot)) {
            locations.push(locationSantaBot);
        }
        user = 0;
    }




}

console.log(`location: ${locations.length}`)



