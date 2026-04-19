function getMultiplyBy (multiplier) {
    return function (a) {
        return a * multiplier;
    }
}

let multipliyBy3 = getMultiplyBy(3);
console.log(multipliyBy3(2));
console.log(getMultiplyBy(5)(10));