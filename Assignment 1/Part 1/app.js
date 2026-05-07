var sub1 = prompt("Enter marks for Maths:");
var sub2 = prompt("Enter marks for English:");

function isValid(mark) {
    if (isNaN(mark)) {
        return false;
    }

    mark = Number(mark);
    if (mark < 0 || mark > 100) {
        return false;
    }
    return true;
}

if (!isValid(sub1) || !isValid(sub2)) {
    document.write("Enter valid marks between 0 and 100.");
}

else {
    sub1 = Number(sub1);
    sub2 = Number(sub2);

    if (sub1 < 40 || sub2 < 40) {
        document.write("Result: Fail");
    } else {

        var avg = (sub1 + sub2) / 2;

        document.write("Average: " + avg + "<br>");

        if (avg >= 75) {
            document.write("Grade: Excellent<br>");
        } else if (avg >= 60) {
            document.write("Grade: Good<br>");
        } else if (avg >= 50) {
            document.write("Grade: Pass<br>");
        } else {
            document.write("Grade: Fail<br>");
        }

        if (sub1 > 85 && sub2 > 85) {
            document.write("Outstanding Performance");
        }
    }
}