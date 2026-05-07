var storedUsername = "admin";
var storedPassword = "12345";

var attempts = 0;

while (attempts < 3) {

    var username = prompt("Enter Username:");
    
    // Username check
    if (username !== storedUsername) {
        document.write("Access Denied: Incorrect Username");
        break;
    }

    var password = prompt("Enter Password:");

    // Password check
    if (password === storedPassword) {

        if (attempts === 0) {
            document.write("Login Successful – Welcome Back");
        } else {
            document.write("Login Successful");
        }

        break;

    } else {
        attempts++;

        if (attempts >= 3) {
            document.write("Too many attempts");
        } else {
            document.write("Incorrect Password<br>");
        }
    }
}