// // Predefined product list
// var products = {
//     "laptop": 60000,
//     "phone": 30000,
//     "headphones": 2000,
//     "mouse": 1000,
//     "keyboard": 2500,
//     "speaker": 4500
// };

// // Total bill
// var total = 0;

// // Take product input
// var productName = prompt("Enter product name:").toLowerCase();

// // Check if product exists
// if (!products.hasOwnProperty(productName)) {
//     alert("Product not available");
// } else {
//     var price = products[productName];
//     total += price;

//     // Check for premium product
//     if (price > 4000) {
//         alert("Premium Product Selected");
//     }

//     // Apply discount
//     var discount = 0;

//     if (total > 5000) {
//         discount = 0.15; // 15%
//     } else if (total > 3000) {
//         discount = 0.10; // 10%
//     }

//     var finalAmount = total - (total * discount);

//     // Show final bill
//     alert("Final Bill Amount: " + finalAmount);
// }
var products = {
    "laptop": 60000,
    "keyboard": 5000,
    "mouse": 3000,
    "phone": 20000,
    "headphones": 5000
}

var total = 0
var productName = prompt("Enter product name:").toLowerCase();

if (!products.hasOwnProperty(productName)) {
    alert("Product not available");
}

else {
    var price = products[productName];
    total += price;
}

if (price > 4000) {
    alert("Premium Product Selected");
}

var discount = 0

if (price > 5000) {
    discount = 0.15;
}

else if (total > 3000) {
    discount = 0.10;
}

var finalAmount = total - (total * discount);

alert("Final Bill Amount: " + finalAmount);