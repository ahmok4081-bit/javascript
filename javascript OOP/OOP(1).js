// var shoes = 100;
// var stateTAx = 1.2;

// function totalPrice(shoes, tax) {
//     return shoes * tax
// }
// var invoke = totalPrice(shoes, stateTAx)
// console.log(invoke)
//2
var purchase1 = {
    shoes: 100,
    stateTAx: 1.2,
    totalPrice: function(){
        var calculation = purchase1.shoes * purchase1.stateTAx;
        console.log('Total price', calculation)
    }

}
purchase1.totalPrice();