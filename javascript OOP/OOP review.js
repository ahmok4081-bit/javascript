class Animal {
    constructor(name, energy) {
        this.name = name;
        this.energy = energy;
    }
}

class Cat extends Animal {
    constructor(name, energy, color) {
        super(name, energy);
        this.color = color;
    }
}

const cat1 = new Cat("Milo", 100, "White");

console.log(cat1.name);   // Milo
console.log(cat1.energy); // 100
console.log(cat1.color);  // White