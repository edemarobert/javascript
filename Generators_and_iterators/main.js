// iterators

let almostIterable = {
    data: [10,30,60,20,10],
    iterator: function () {
        return {
            next: function () {
                return {
                    value: undefined, 
                    done: false
                }
            }
        }
    }
}

it = almostIterable.iterator();
console.log(it.next());


let almostIterable_1 = {
    data_1: [10, 30, 60, 20, 90],
    iterator_1: function () {
        let index = -1;
        let data = this.data_1;
        return {
            next: function () {
                index++;
                return {
                    value_1: data.length === index ? undefined : data[index],
                    done: data.length === index
                }
            }
        }
    }
}

let it_1 = almostIterable_1.iterator_1();
console.log(it_1.next());
console.log(it_1.next());

// generators
function * generator () {
    yield 10;
    yield 20;
    yield 30;
}
let gen = generator();
console.log(gen.next());
console.log(gen.next());
console.log(gen.next());


function * generator_1 () {
    for ( let i = 10; i <= 30; i += 10) {
        yield i;
    }
}

let gen_1 = generator_1();
console.log(gen_1.next());
console.log(gen_1.next());
console.log(gen_1.next());


function * generato_2 () {
    let data = [10, 20, 30];
    for (let element of data) {
        yield element;
    }
}

let gen_2 = generato_2();
console.log(gen_2.next());
console.log(gen_2.next());
console.log(gen_2.next());
console.log(gen_2.next());

let interable_3 = {
    data: [10, 20, 30, 40, 50],
    [Symbol.iterator]: function * () {
        for (element of this.data) {
            yield element;
        }
    }
}
let it_3 = interable_3[Symbol.iterator]();
console.log(it_3.next());
console.log(it_3.next());
for (a of interable_3) {
    console.log(a);
}
console.log(...interable_3);
console.log([...interable_3]);

let factorialGenerator = function * (range = Infinity) {
    let last = 1;
    for ( let index = 1; index <= range; index++) {
        last*=index;
        yield last;
    }
}
let factorial = factorialGenerator(3);
console.log(factorial.next());
console.log(factorial.next());
console.log(factorial.next());
console.log(factorial.next());


class Factorial {
    constructor (range = Infinity) {
        this.range = range;
    }
    [Symbol.iterator] = function * () {
        let last = 1;
        for (let index =1; index <= this.range; index++) {
            last *= index;
            yield last;
        }
    }
}

let factorial_1 = new Factorial(5);
console.log([...factorial_1]);
let it_4 = factorial_1[Symbol.iterator]();
console.log(it_4.next().value);
console.log(it_4.next().value);
console.log(it_4.next().value);


function * fibonacci (range = Infinity) {
    let lastButOne = 0, last = 1;
    yield lastButOne;
    yield last;
    for (let i = 1; i <= range; i++) {
        let temp = lastButOne + last;
        lastButOne = last;
        last = temp;
        yield last;
    }
}

let fibIt_1 = fibonacci(10);
console.log([...fibIt_1]);
let fibIt_2 = fibonacci();
console.log(fibIt_2.next().value);
console.log(fibIt_2.next().value);
console.log(fibIt_2.next().value);
console.log(fibIt_2.next().value);
let fibIt_3 = fibonacci(5);
for ( let f of fibIt_3) {
    console.log(f);
}