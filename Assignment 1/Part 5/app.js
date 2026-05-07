var password = prompt("Enter password:");
var strength = "";

if (password.length < 6) {
    alert("Weak password");
}
else {

    var hasLetter = false;
    var hasNumber = false;

    for (var i = 0; i < password.length; i++) {
        var al = password[i];

        if (al >= 'a' && al <= 'z' || al >= 'A' && al <= 'Z') {
            hasLetter = true;
        }
        else if (al >= '0' && al <= '9') {
            hasNumber = true;
        }
    }

    if (hasLetter && hasNumber) {
        strength = "Strong Password";
    } else if (hasLetter) {
        strength = "Medium Password";
    } else {
        strength = "Weak Password";
    }

    if (password.indexOf("123") !== -1) {
        alert("Avoid common patterns");
    }

    alert(strength);
}