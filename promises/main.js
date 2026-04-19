
let p = new Promise((resolve, reject) => {
    let value = Math.floor(Math.random() * 4);
    if (value === 0) {
        reject(new Error('!!!'));
    } else {
        setTimeout(() => {
            resolve(value);
        }, value * 1000);
    }
});

let handleResolved = function (value) {
    console.log(value);
}
let handleReject = function (error) {
    console.log(`Error: ${error.message}`);
}
p.then(handleResolved, handleReject);
console.log('End');

let p_1 = new Promise (function (resolve, reject) {
    setTimeout(() => resolve(5), 1000);
});
p_1.then(v => console.log(v)).finally(() => console.log('Promise is settled'));
p_1.finally(() => console.log('promise is settled')).then(v => console.log(v));


let p_2 = new Promise (function(resolve, reject) {
    setTimeout(() => reject('err'), 1000);
});
p_2.finally(() => console.log('promise is settled')).then(v => console.log(v), e => console.log(e));
p_2.finally(() => console.log('promise is settled')).catch( e => console.log(e));

let p_3 = new Promise (function(resolve, reject) {
    setTimeout(() => resolve(5), 1000);
});
p_3.then(v => {console.log(v)});
p_3.then(v => {console.log(v)});
p_3.then(v => {console.log(v)});


let p_4 = new Promise((resolve, reject) => {
    resolve(5);
});
p_4.finally(() => {
    console.log('end')
})
.then(v => {
    console.log(v);
    return ++v;
})
.then(v => {
    console.log(v);
    return ++v;
})
.then(v => {
    console.log(v);
});


let p_5 = new Promise((resolve, reject) => {
    resolve(5);
});
p_5.then(v => {
    console.log(v);
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve(6), 1000);
    });
})
.then(v => {console.log(v)}); 

let promises = [
    new Promise((resolve, reject) => {
        setTimeout(() => resolve(1), 1000);
    }),
    new Promise((resolve, reject) => {
        setTimeout(() => resolve(3), 3000);
    }),
    new Promise((resolve, reject) => {
        setTimeout(() => reject('err 2'), 2000);
    })
];
Promise.all(promises).then(resolved => resolved.forEach(p => console.log(p))).catch(e => console.log(e));

let promises_1 = [
    new Promise((resolve, reject) => {
        setTimeout(() => resolve(4), 4000);
    }),
    new Promise((resolve, reject) => {
        setTimeout(() => resolve(3), 3000);
    }),
    new Promise((resolve, reject) => {
        setTimeout(() => resolve(2), 2000);
    }),
];
Promise.any(promises_1)
.then(p => console.log(`any: first resolved ${p}`));
Promise.race(promises_1)
.then(p => console.log(`race: first resolved ${p}`));

let promises_2 = [
    new Promise((resolve, reject) => {
        setTimeout(() => resolve(4), 4000);
    }),
    new Promise((resolve, reject) => {
        setTimeout(() => resolve(3), 3000);
    }),
    new Promise((resolve, reject) => {
        setTimeout(() => reject('err 2'), 2000);
    }),
];
Promise.any(promises_2)
.then(p => console.log(`any: resolved ${p}`))
.catch(e => console.log(`any: rejected ${e}`));
Promise.race(promises_2)
.then(p => console.log(`race: resolved ${p}`))
.catch(e => console.log(`race: rejected ${e}`));


let promises_3 = [
    new Promise((resolve, reject) => {
        setTimeout(() => reject('err 3'), 3000);
    }),
    new Promise((resolve, reject) => {
        setTimeout(() => reject('err 2'), 2000);
    }),
    ];
    Promise.any(promises_3)
    .then(p => console.log(`any: resolved ${p}`))
    .catch(e => console.log(`any: rejected ${e}`));
    Promise.race(promises_3)
    .then(p => console.log(`race: resolved ${p}`))
    .catch(e => console.log(`race: rejected ${e}`));
    