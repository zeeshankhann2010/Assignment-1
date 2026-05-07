var p1 = +prompt("Item 1 price:");
var p2 = +prompt("Item 2 price:");
var p3 = +prompt("Item 3 price:");

if (p1 <= 0 || p2 <= 0 || p3 <= 0) {
    alert("Invalid input");
} else {

    var total = p1 + p2 + p3;

    if (p1 > 2000 || p2 > 2000 || p3 > 2000) {
        alert("Expensive Item Included");
    }

    var finalBill;

    if (total > 5000) {
        finalBill = total * 0.85;
    } 
    else if (total > 3000) {
        finalBill = total * 0.90;
    } 
    else {
        finalBill = total;
    }

    // Output
    alert("Total = " + total);
    alert("Final Bill = " + finalBill);
}