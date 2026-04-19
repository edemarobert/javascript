let point = {x:0, y:0};
let coloredPoint = {color: "red"};
coloredPoint.__proto__ = point;
console.log(Object.getOwnPropertyNames(coloredPoint));
console.log(coloredPoint.color);
console.log(coloredPoint.x);

let animal = {
    eats: true,
    greet: function() { console.log("Hello!"); }
};

let dog = {
    barks: true
};

// Set dog's prototype to animal
Object.setPrototypeOf(dog, animal);

console.log(dog.barks); // true (from dog)
console.log(dog.eats);  // true (inherited from animal)
dog.greet();            // "Hello!" (inherited from animal)


figure = {
    getType: function() {
        return this.type ? this.type : "unknown";
    }
};

let circle = {
    type: "circle", center: {x: 0, y: 0}, radius: 100
};
circle.__proto__ = figure;
console.log(figure.getType());
console.log(circle.getType());

let circle_1 = Object.create(figure);
circle_1.type = "circle";
circle_1.center = {x: 0, y: 0};
circle_1.radius = 100;
console.log(circle.getType());

let figure_1 = function() {
    this.getType = function() {
        return this.type ? this.type : "unknown";
    }
};

let Figure = new figure_1;

let Circle = function(center, radius) {
    this.type = "circle";
    this.center = center;
    this.radius = radius;
};
Circle.prototype = Figure;
let circle_2 = new Circle({x: 0, y: 0,}, 10);

let Triangle = function(v1, v2, v3) {
    this.type = "triangle";
    this.vertices = [ v1, v2, v3];
};
Triangle.prototype = Figure;
let triangle1 = new Triangle({x:0, y:0}, {x:50, y:50}, {x:10, y:100});
console.log(triangle1.getType());
