function showItinerary(place1, place2, place3) {
    console.log("Visit " + place1);
    console.log("Visit " + place2);
    console.log("Finish with a visit to " + place3);
}

let top3 = [
    "Colosseum",
    "Trevi Fountain",
    "Vatican City"
];

showItinerary(...top3);