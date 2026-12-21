// Travel enquiry form validation

const tripForm = document.getElementById("tripForm");

if (tripForm) {
    tripForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const destination = document.getElementById("destination").value;
        const budget = document.getElementById("budget").value;
        const confirmation = document.getElementById("confirmation");

        confirmation.hidden = true;

        // Check required fields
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

        // Display confirmation message
        confirmation.textContent =
            "Thank you, " + name + "! Your trip enquiry for " +
            destination + " with a budget of PKR " + budget +
            " has been completed successfully.";

        confirmation.hidden = false;

        // Clear the form
        tripForm.reset();
    });
}// Travel enquiry form validation

const tripForm = document.getElementById("tripForm");

if (tripForm) {
    tripForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const destination = document.getElementById("destination").value;
        const budget = document.getElementById("budget").value;
        const confirmation = document.getElementById("confirmation");

        confirmation.hidden = true;

        // Check required fields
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

        // Display confirmation message
        confirmation.textContent =
            "Thank you, " + name + "! Your trip enquiry for " +
            destination + " with a budget of PKR " + budget +
            " has been completed successfully.";

        confirmation.hidden = false;

        // Clear the form
        tripForm.reset();
    });
}
