class AlmostEmptyClass {
    constructor (something) {
        console.log(something);
    };
    sayHi () {
        console.log("Hi!");
    };
    static sayHello() {
        console.log("Hello!");
    };
};

let almostEmptyObject = new AlmostEmptyClass(120);
almostEmptyObject.sayHi();
almostEmptyObject.sayHello();
AlmostEmptyClass.sayHello();

class Vehicle {
    constructor ({id, latitude, longitude}) {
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
        return {
            latitude: this.latitude, longitude: this.longitude
        };
    };
    static isSameId(v1, v2) {
        return v1.id === v2.id;
    };
};

let vehicle_1 = new Vehicle({longitude: 18.213423, latitude: 59.367628, id: "AL1024"});
let vehicle_2 = new Vehicle({longitude: 0, latitude: 0, id: "AL1024"});
let vehicle_3 = new Vehicle({longitude: 18.213423, latitude: 59.367628, id: "AL1026"});
Vehicle.isSameId(vehicle_1, vehicle_2); // -> true
Vehicle.isSameId(vehicle_1, vehicle_2);

Vehicle.isSameId =  function(v1, v2) {
    return v1.id === v2.id;
};
