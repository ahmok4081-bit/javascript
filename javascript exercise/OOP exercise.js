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
// const myAnimal = new Animal("sakada", 4);
// console.log(myAnimal.introduce())
class dog extends Animal{
    constructor(name, age){
        super(name, age)
    }
    makeSound(){
        return "woof woof"
    }
}
class Cat extends Animal{
    constructor(names, age){
        super(names, age);
    }
    aboutmycat(){
        return `my cat name is ${this.name} my age cat is ${this.age}`;
    }

    
    makeSound() {
        return "Meow Meow"
    }

}
const myCat = new Cat("Mai", 3);
const mydog = new dog("Free", 0.8);
console.log(myCat.aboutmycat());
console.log(mydog.introduce())
