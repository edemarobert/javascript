let contact = {
    _tel: "0777669990",
    get tel() {return this._tel},
    set tel(t) {this._tel = t;}
};

console.log(contact.tel);
contact.tel = "0777669990";
console.log(contact.tel);

let contact_1 = {
    _age: 36,
    firstName: "David",
    lastName: "Taylor",
    get fullName() {return `${this.firstName} ${this.lastName}`;},
    get age() {return this._age},
    set age(a) {if (a > 0) this._age = a}
}

console.log(contact_1.fullName);
contact_1.age = -20;
console.log(contact_1.age)