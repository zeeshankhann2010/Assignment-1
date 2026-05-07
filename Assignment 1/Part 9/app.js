var correct1 = "html"
var correct2 = "css"
var correct3 = "javascript"

var score = 0

var ans1 = prompt("Q1: What language is used to structure web pages?");
if (ans1.toLowerCase() === correct1) {
    score++;
}

var ans2 = prompt("Q2: What language is used for styling?");
if (ans2.toLowerCase() === correct2) {
    score++;
}

var ans3 = prompt("Q3: What language is used for logic?");
if (ans3.toLowerCase() === correct3) {
    score++;
}

if (score === 3) {
    alert("Excellent Performance");
} else if (score === 2) {
    alert("Good Job");
} else if (score === 1) {
    alert("Needs Improvement");
} else {
    alert("Try Again");
}