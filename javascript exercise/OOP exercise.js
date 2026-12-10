////////// Exercise 1 /////////////
class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `My name is ${this.name} and I am ${this.age}`;
    }

    makeSound() {
        return "Some generic animal sound";
    }
}

const myAnimal = new Animal("sakada", 4);
console.log(myAnimal.makeSound());

//////// Exercise 2 ///////////////
class Dog extends Animal {
    constructor(name, age) {
        super(name, age);
    }

    makeSound() {
        return "Woof! Woof!";
    }
}

class Cat extends Animal {
    constructor(names, age) {
        super(names, age);
    }

    aboutmycat() {
        return `my cat name is ${this.name} my age cat is ${this.age}`;
    }

    makeSound() {
        return "Meow! Meow!";
    }
}

const myCat = new Cat("Mai", 3);
const myDog = new Dog("Free", 0.8);
console.log(myCat.makeSound());
console.log(myDog.introduce());

/////////// Exercise 3 ////////////
const animals = [
    new Dog("Buddy", 3),
    new Cat("Kitty", 2),
    new Animal("Unknown", 5)
];

for (const animal of animals) {
    console.log(animal.makeSound());
}