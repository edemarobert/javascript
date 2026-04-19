const value = 200;
async function getSquare(v) {
    const response = await fetch(`http://localhost:3000/json?value=${v}`);
    const data = await response.json();
    console.log(`server: ${v} * ${v} = ${data.square} (${data.time}ms)`);
};
getSquare(200);
console.log(`browser: ${value} * ${value} = ${value * value}`);

function newPromise () {
    return new Promise (function (resolve, reject) {
        setTimeout(() => reject(new Error('something bad happened')), 1000);
    });
}

async function async_function () {
    try {
        let response = await newPromise();
        console.log(response);
    } catch {
        console.log(`error: ${error.message}`);
    }
}
async_function();