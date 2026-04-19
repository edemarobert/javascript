function getPoint () {
    function inc(n) {
        return ++n;
    };
    return {
        x: 10,
        y: 20,
        incX: function () {
            this.x = inc(this.x);
        },
        incY: function () {
            this.y = inc(this.y);
        }
    };
}

let point = getPoint();
console.log(point);
point.incX();
console.log(point);