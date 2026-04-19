let createPoint = function (x, y) {
    return {
        x: x,
        y: y
    }
};

// or

let createPoint_1 = function (x, y) {
    return {
        x, 
        y
    }
};

// or

let createPoint_2 = (x, y) => ({x, y});

let createColoredPoint = (x, y, color) => {
    let _info = "... object under construction";
    let _color = color;
    console.log(_info);
    return {
        x, y, getColor() {return _color}
    }
};

let coloredPoint1 = createColoredPoint (1, 1, "red");
let coloredPoint2 = createColoredPoint (2, 2, "green");

console.log(coloredPoint1.getColor());
console.log(coloredPoint2.getColor());
console.log(coloredPoint1._color);