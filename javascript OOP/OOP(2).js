// var bird = {
//     hasWings: true,
//     canFly:true,
//     hasFeathers: true
// }
// var eagle1 = Object.create(bird);
// console.log("eagle1: ", eagle1);

// console.log("eaggle1 has wings", eagle1.hasWings);
// console.log("eagle can fly", eagle1.canFly);

// var engle2 = Object.create(bird);
// console.log("angle2 has Wings", engle2.hasWings);
///////////
class Train {
    constructor(color, lightsOn) {
        this.color = color;
        this.lightsOn = lightsOn;
    }
    toggleLights() {
        this.lightsOn = !this.lightsOn;
    }
    lightsStatus() {
        console.log('Lights on?', this.lightsOn);
    }
    getSelf() {
        console.log(this);
    }
    getPrototype() {
        var proto = Object.getPrototypeOf(this);
        console.log(proto);
    }
}
// class HighSpeedTrain{
//     constructor(passengers, highSpeedOn, color, lightsOn){
//         super(color, lightsOn);
//         this.passengers = passengers;
//         this.highSpeedOn = highSpeedOn;
//     }
//     toggleHighSpeed() {
//         this.highSpeedOn = !this.highSpeedOn;
//         console.log('High speed status:', this.highSpeedOn);
//     }
// }
// var train = new Train('red', false)
// train4.toggleLights(); // undefined
// train4.lightsStatus(); // Lights on? true
// train4.getSelf(); // Train {color: 'red', lightsOn: true}
// train4.getPrototype(); // {constructor: f, toggleLights: f, lightsStatus: f, getSelf: f, getPrototype: f}
// /////