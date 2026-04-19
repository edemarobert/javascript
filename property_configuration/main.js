let contact = {
    _age: 36,
    firstName: "David",
    lastName: "Taylor",
    get fullName() {return `${this.firstName} ${this.lastName}`},
    get age() {return this._age;},
    set age(a) {if (a > 0) this._age = a;}
};

let keys = Object.keys(contact);
console.log(keys);
let allKeys = Object.getOwnPropertyNames(contact);
console.log(allKeys);

let desc = Object.getOwnPropertyDescriptor(contact, "firstName");
console.log(desc);

let contact_1 = {};
Object.defineProperty(contact, "_age", {
    value: 36,
    writable: true,
    enumerable: false,
    configurable: true
});
Object.keys(contact_1);
console.log(contact_1._age);

Object.defineProperty(contact_1, "name", {
    value: contact_1.name, 
    writable: false, 
    enumerable: false, 
    configurable: true
});
contact_1.name = "David";
console.log(contact_1.name);