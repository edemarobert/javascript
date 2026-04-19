class Vehicle {
    constructor({id, latitude, longitude}) {
        this.id = id;
        this.latitude = latitude;
        this.longitude = longitude;
    };
    set position({latitude, longitude}) {
        this.time = Date.now();
        this.latitude = latitude;
        this.longitude = longitude;
    };
    get position() {
        return {
            latitude: this.latitude, longitude: this.longitude
        };
    };
}

class Bus extends Vehicle {
    constructor({seats, id, latitude, longitude}) {
        super({id, latitude, longitude});
        this.seats = seats;
    }
}

let bus = new Bus({seats: 40, longitude: 18.213423, latitude: 59.367628, id: "AL1024"}); 
console.log(bus.seats); // -> 40
console.log(bus.id); // -> ! undefined