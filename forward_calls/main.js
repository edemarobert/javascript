'use strict';
let point = {
    x: 100,
    y: 200
}

function showPoint(message) {
    console.log(`${message} [${this.x}:${this.y}]`);
}

let showCoordinates = showPoint.bind(point, 'coordinates');
showCoordinates();
showCoordinates('point');

let point_1 = {
    x: 100,
    y: 200
}
function showPoint(msg) {
    console.log(this);  // -> {x: 100, y: 200}
    console.log(`${msg} [${this.x}:${this.y}]`); // -> coordinates [100:100]
}
showPoint.apply(point_1, ['coordinates']);


let point_2 = {
    x: 100,
    y: 200
}
function showPoint(msg) {
    console.log(this);  // -> {x: 100, y: 200}
    console.log(`${msg} [${this.x}:${this.y}]`); // -> coordinates [100:100]
}
showPoint.call(point_2, 'coordinates');
