let AlmostEmpty = function(something) {
    console.log(something);
    this.sayHi = function() {
        console.log("Hi");
    };
};


class ExtendedClass extends AlmostEmpty {
    constructor(name) {
        super("I am super...");
        this.name = name;
    };
    sayHi() {
        console.log(`Hi ${this.name}!`);
    };
};

let obj = new ExtendedClass("Bob");
obj.sayHi();