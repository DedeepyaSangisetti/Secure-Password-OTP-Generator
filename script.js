// Character sets
const NUMBERS = "0123456789";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const SYMBOLS = "!@#$%^&*_=+-/.?<>";

const ALL_CHARS = NUMBERS + LOWERCASE + UPPERCASE + SYMBOLS;

// Generate OTP (numbers only)
function generateOTP() {
    let length = parseInt(document.getElementById("length").value);
    let otp = "";
    for (let i = 0; i < length; i++) {
        otp += NUMBERS.charAt(Math.floor(Math.random() * NUMBERS.length));
    }
    document.getElementById("result").textContent = otp;
}

// Generate strong password
function generatePassword() {
    let length = parseInt(document.getElementById("length").value);
    let password = "";

    // Ensure at least one char from each category
    password += NUMBERS.charAt(Math.floor(Math.random() * NUMBERS.length));
    password += LOWERCASE.charAt(Math.floor(Math.random() * LOWERCASE.length));
    password += UPPERCASE.charAt(Math.floor(Math.random() * UPPERCASE.length));
    password += SYMBOLS.charAt(Math.floor(Math.random() * SYMBOLS.length));

    // Fill the rest
    for (let i = 4; i < length; i++) {
        password += ALL_CHARS.charAt(Math.floor(Math.random() * ALL_CHARS.length));
    }

    // Shuffle password
    password = password.split('').sort(() => 0.5 - Math.random()).join('');
    document.getElementById("result").textContent = password;
}
