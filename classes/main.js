let vehicle_1 = function ({id, latitude, longitude}) {
    this.setPosition = function({latitude, longitude}) {
        this.time = Date.now();
        this.longitude = longitude;
        this.latitude = latitude;
    };
    this.getPosition = function() {
        return {latitude: this.latitude, longitude: this.longitude}
    };
    this.id = id;
    this.status = "unavailable";
    this.setPosition({latitude, longitude});
}

let vehicle1 = new vehicle_1({id: "AL1024", latitude: 59.367647, longitude: 18.213451});
let vehicle2 = new vehicle_1({longitude: 18.213423, latitude: 59.367628, id: "AL1024"});

// declaration
class EmptyClass {};
let emptyObject = new EmptyClass;

// usage
class AlmostEmptyClass {
    constructor(sth) {
        console.log(sth)
    };
    sayHi () {
        console.log("Hi!")
    };
}

let almostEmptyObject = new AlmostEmptyClass(120);
almostEmptyObject.sayHi();

// implementation
class Vehicle {
    constructor({id, latitude, longitude}) {
        this.id = id;
        this.status = "unavailable";
        this.setPosition({latitude, longitude});
    };
    setPosition({latitude, longitude}) {
        this.time = Date.now();
        this.longitude = longitude;
        this.latitude = latitude;
    };
    getPosition() {
        return {latitude: this.latitude, longitude: this.longitude}
    };
}

let vehicle =new Vehicle({longitude: 18.213423, latitude:  59.367628, id: "AL1024"});
vehicle.setPosition({longitude: 18.193121, latitude: 59.378654});
console.log(vehicle.getPosition());