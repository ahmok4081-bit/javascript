class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `My name is ${this.name} and I am ${this.age}`;
    }

    makeSound() {
        return "some generic animal sound";
    }
}
const myAnimal = new Animal("sakada", 4);
console.log(myAnimal.introduce())
