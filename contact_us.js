console.log("Contact Us JavaScript is running!");

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("form");
    const message = document.getElementById("message");
    const charCount = document.getElementById("charCount");
    const result = document.getElementById("result");

    // Character counter
    function countCharacters() {
        const length = message.value.length;
        charCount.textContent = length + " / 600 characters";
    }

    message.addEventListener("input", countCharacters);
    countCharacters();

    // Form validation
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("numb").value.trim();
        const reason = document.getElementById("reason").value;
        const msg = message.value.trim();

        result.textContent = "";
        result.style.color = "";

        if (!name || !email || !phone || !reason || !msg) {
            result.textContent = "Please complete all required fields.";
            result.style.color = "red";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            result.textContent = "Please enter a valid email address.";
            result.style.color = "red";
            return;
        }

        if (msg.length > 600) {
            result.textContent = "Message exceeds the 600-character limit.";
            result.style.color = "red";
            return;
        }

        result.textContent =
            "Your details have been checked successfully. This demonstration form does not send messages to a server.";
        result.style.color = "green";
    });
});
