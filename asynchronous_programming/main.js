import express from "express";
import cors from "cors";
import XMLHttpRequest from "xhr2";


var server = express();
server.use(express.urlencoded({extended: true}));
server.use(express.json());
server.use(cors({origin: '*'}));
const sleep = (waitTimeInMs) => Promise(resolve => setTimeout(resolve, waitTimeInMs));
server.get('/', (req, res, next) => {
    res.send('Sample site');
}) ;
server.get("json", async (req, res, next) => {
    const time = Math.floor(Math.random() * 1000) + 1000;
    let square = req.query.value || 0;
    square *= square;
    await sleep(time);
    res.json({'time': time, 'square': square});
});
server.listen(3000, () => {
    console.log("server running on port 3000");
});

const value = 200;

let request = new XMLHttpRequest();
let responseLoaded = () => {
    if (request.status === 200) {
        const resp = JSON.parse(request.responseText);
        console.log(`server: ${value} * ${value} = ${resp.square} (${resp.time}ms)`);
    }
}

request.onload = responseLoaded;
request.open('GET', `http://localhost:3000/json?value=${value}`);
request.send();
console.log(`browser: ${value} * ${value} = ${value * value}`);

const value_1 = 200;
let request_1 = new XMLHttpRequest();
request_1.addEventListener("load", () => {
    if (request.status === 200) {
        const resp = JSON.parse(request.responseText);
        console.log(`server: ${value_1} * ${value_1} = ${resp.square} (${resp.time}ms)`);
    }
});
request.open('GET', `http://localhost:3000/json?value=${value_1}`);
request.send();
console.log(`browser: ${value_1} * ${value_1} = ${value_1 * value_1}`);

// alt: using promises
let promise = new Promise(function (resolve, reject) {
    let request = new XMLHttpRequest();
    request.onload = () => {
        if ( request.status === 200) {
            resolve(JSON.parse(request.responseText))
        } else {
            reject(new Error(request.status));
        }
    };
    request.open('GET', `http://localhost:3000/json?value=${value}`);
    request.send();
});
promise.then(
    function (result) {
        console.log(`server: ${value} * ${value} = ${result.square} (${result.time}ms)`);
    },
    function (error) {
        console.log(error.message)
    }
);

// alt: using fetch
fetch(`http://localhost:3000/json?value=${value}`)
.then(response => response.json())
.then(data => {
    console.log(`server: ${value} * ${value} = ${data.square} (${data.time}ms)`);
});
console.log(`browser: ${value} * ${value} = ${value * value}`);