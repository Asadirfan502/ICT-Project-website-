// Trip form validation and confirmation

const tripForm = document.getElementById("tripForm");

if (tripForm) {

    tripForm.addEventListener("submit", function (event) {

        // Prevent the page from reloading
        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const destination = document.getElementById("destination").value;
        const budget = document.getElementById("budget").value;

        const confirmation = document.getElementById("confirmation");

        // Hide previous confirmation
        confirmation.hidden = true;

        // Check empty fields
        if (name === "" || email === "" || destination === "" || budget === "") {
            alert("Please fill in all fields.");
            return;
        }

        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Validate budget
        if (isNaN(budget) || Number(budget) <= 0) {
            alert("Please enter a valid budget.");
            return;
        }

        // Display success message
        confirmation.textContent =
            "✓ Thank you, " + name +
            "! Your trip request for " + destination +
            " with a budget of PKR " +
            Number(budget).toLocaleString("en-US") +
            " has been submitted successfully (demo).";

        confirmation.hidden = false;

        // Reset form fields
        tripForm.reset();

    });

}
