// Dishes Data
const dishData = [
    { name: "Italian pasta", price: 9.55 },
    { name: "Rice with veggies", price: 8.65 },
    { name: "Chicken with potatoes", price: 15.55 },
    { name: "Vegetarian Pizza", price: 6.45 },
];

// Tax Value 
const tax = 1.20;

// Task 1: Implement getPrices()
function getPrices(taxBoolean) {
    if (typeof taxBoolean !== "boolean") {
        console.log("You need to pass a boolean to the getPrices call!");
        return;
    }

    for (const dish of dishData) {
        const finalPrice = taxBoolean ? dish.price * tax : dish.price;
        console.log(`Dish: ${dish.name}, Price: $${finalPrice.toFixed(2)}`);
    }
}

// Task 2: Implement getDiscount()
function getDiscount(taxBoolean, guests) {
    if (typeof taxBoolean !== "boolean") {
        console.log("You need to pass a boolean to the getPrices call!");
        return;
    }

    if (typeof guests !== "number" || guests <= 0 || guests >= 30) {
        console.log("The second argument must be a number between 0 and 30");
        return;
    }

    getPrices(taxBoolean);

    const discount = guests < 5 ? 5 : 10;
    console.log(`Discount is: $${discount}`);
}

// Call getDiscount() with sample arguments
/**:
 * getDiscount(true, 2)  -> Should log dishes with 20% tax + "Discount is: $5"
 * getDiscount(false, 10) -> Should log dishes without tax + "Discount is: $10"
 * getDiscount()          -> Should trigger the defensive "You need to pass..." message
 */
getDiscount(true, 2);
getDiscount(false, 10);