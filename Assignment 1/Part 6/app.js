var balance = Number(prompt("Enter current balance:"));
var deposit = Number(prompt("Enter deposit amount:"));

if(deposit <= 0 || isNaN(deposit)){
    alert("Invalid amount")
}

else{
    balance = balance + deposit;

if(deposit < 20000){
    alert("Large amount detected")
}

if (balance > 100000) {
    alert("High Account Balance");
}

alert("Updated Balance: " + balance);
}