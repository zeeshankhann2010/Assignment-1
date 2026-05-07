var brands = ["Samsung", "Apple", "Xiaomi", "Realme"]
var prices = [120000, 60000, 30000, 40000]

var userBrand = prompt("Enter mobile brand name:");

var index = brands.indexOf(userBrand);
if (index === -1) {
    alert("Brand not available")
}
var price = prices.lowercase

else {
    var price = prices[index];
    alert("Price: " + price);

    if (price > 50000) {
        alert("High end device")
    }

    else if (price >= 20000 && price <= 50000) {
        alert("Mid-Range Device");
    } else {
        alert("Budget friendly");
    }
}