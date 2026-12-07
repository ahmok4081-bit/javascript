class Animal {
    constructor(name, color) {
        this.name = name;
        this.color = color;
    }

    eat() {
        console.log(`${this.name} is eating.`);
    }
}

const dog = new Animal("Buddy", "Brown");
const cat = new Animal("Milo", "White");

dog.eat(); // Buddy is eating.
cat.eat(); // Milo is eating.