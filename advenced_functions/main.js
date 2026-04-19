function test (...args) {
    let msg = `length: ${args.length}, args`;
    args.forEach(arg => {msg += `${arg}`});
    console.log(msg);
}

test(100, 200,300);
test(100);

function test_1(firstArg, ...anotherArg) {
    let message = `first argument: ${firstArg}, length: ${anotherArg.length}, arguments: `;
    anotherArg.forEach(argument => {message += `${argument}`});
    console.log(message);
}

test_1(100, 200, 300);
test_1(100);