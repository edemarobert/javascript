class AlmostEmptyClass {
    constructor(sth) {
        console.log(sth);
    };
    sayHi() {
        console.log("Hi!");
    };
};

class ExtendedClass extends AlmostEmptyClass {
    constructor(name) {
        super("I am super...");
        this.name = name;
    };
    sayHi() {
        console.log(`Hi ${this.name}`);
    };
    newHi() {
        this.sayHi();
    };
    oldHi() {
        super.sayHi();
    };
};

let object1 = new ExtendedClass("Bob");
object1.sayHi();
object1.newHi();
object1.oldHi();