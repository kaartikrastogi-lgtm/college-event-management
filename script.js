
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const selectedEvent = document.getElementById("event").value;

    // Mobile number validation
    const mobilePattern = /^[0-9]{10}$/;

    if (name.length < 2) {
        showMessage("Please enter a valid name.", "red");
        return;
    }

    if (!email) {
        showMessage("Please enter your email.", "red");
        return;
    }

    if (!mobilePattern.test(mobile)) {
        showMessage("Enter a valid 10-digit mobile number.", "red");
        return;
    }

    if (selectedEvent === "") {
        showMessage("Please select an event.", "red");
        return;
    }

    // Successful registration
    showMessage(
        "Registration successful! " + name +
        ", you have registered for " + selectedEvent + ".",
        "green"
    );

    // Reset form
    form.reset();

});

// Function to display messages
function showMessage(text, color) {

    message.textContent = text;
    message.style.color = color;

}
