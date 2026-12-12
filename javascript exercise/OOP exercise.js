// Task 1: Code a Person class
class Person {
    constructor(names, age, energy) {
        this.names = names;
        this.age = age;
        this.energy = energy;
    }
    sleep() {
        this.energy += 10;
    }
    dosomethingFun() {
        this.energy -= 10;
    }
        
}

// Task 2: Code a Worker class
class Worker extends Person {
    constructor(xp, hourlyWage) {
        this.xp = xp;
        this.hourlyWage = hourlyWage;
    }
    goToWork() {
        this.xp += 10
    }
    const intern = new Worker()
    }

}

// Task 3: Code an intern object, run methods
function intern() {
}

// Task 4: Code a manager object, methods
function manager() {
}