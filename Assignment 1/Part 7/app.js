var days = Number(prompt("Enter present days (out of 30)"))

if (days < 0 || days > 30 || isNaN(days)) {
    alert("Invalid input");
}

else {
    var percent = (days / 30) * 100;

    if (percent == 100) {
        alert("Perfect Attendance");
    }
    else if (percent >= 75) {
        alert("Eligible");
    }
    else if (percent >= 50) {
        alert("Warning");
    }
    else {
        alert("Not Eligible");
    }
}