var hours = Number(prompt("How many hours you work in a day?"))

if (isNaN(hours) || hours < 0 || hours > 24) {
    alert("Invalid input")
}

else {
    if (hours >= 8) {
        alert("Full Working Day");
    }
    else if (hours >= 4 && hours <= 7) {
        alert("Partially Present");
    } else {
        alert("Absent");
    }

    if (hours > 10) {
        alert("Overtime");
    }
}