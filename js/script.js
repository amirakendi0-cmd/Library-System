/* ===================================================================
   Library Study Room Booking System
   JavaScript - DOM Manipulation & Client-Side Validation
   Author: Rayaan
   Role: JavaScript DOM & Validation Lead
   =================================================================== */

// Array to store all bookings made during this session (in-memory).
// Each booking is an object holding the details from the form.
var bookingsList = [];

// Runs once the page has fully loaded
document.addEventListener("DOMContentLoaded", function () {

    var bookingForm = document.getElementById("bookingForm");

    // Some pages (about.html, contact.html) won't have this form,
    // so we stop here if it isn't found on the current page.
    if (!bookingForm) {
        return;
    }

    var purposeField = document.getElementById("purpose");
    var characterCount = document.getElementById("characterCount");

    // Live character counter for the purpose textarea
    if (purposeField && characterCount) {
        purposeField.addEventListener("input", function () {
            var remaining = 300 - purposeField.value.length;
            characterCount.textContent = remaining + " characters remaining.";
        });
    }

    // Listen for the form submit event
    bookingForm.addEventListener("submit", function (event) {
        // Stop the page from submitting to process.php while we check it
        event.preventDefault();

        // Collect the equipment checkboxes into an array of values
        var equipmentBoxes = document.querySelectorAll('input[name="equipment"]:checked');
        var selectedEquipment = [];
        for (var i = 0; i < equipmentBoxes.length; i++) {
            selectedEquipment.push(equipmentBoxes[i].value);
        }

        // Collect the form data into one object (shows use of an object)
        var newBooking = {
            name: document.getElementById("studentName").value.trim(),
            studentId: document.getElementById("studentID").value.trim(),
            email: document.getElementById("email").value.trim(),
            room: document.getElementById("room").value,
            date: document.getElementById("bookingDate").value,
            timeSlot: document.getElementById("timeSlot").value,
            groupSize: document.getElementById("groupSize").value.trim(),
            purpose: document.getElementById("purpose").value.trim(),
            equipment: selectedEquipment,
            agreedToTerms: document.getElementById("terms").checked
        };

        // Run validation - returns an array of error messages
        var errors = validateBooking(newBooking);

        if (errors.length > 0) {
            displayStatusMessage(errors, "error");
        } else {
            addBooking(newBooking);
            bookingForm.reset();
            if (characterCount) {
                characterCount.textContent = "Maximum 300 characters.";
            }
            displayStatusMessage(["Booking confirmed for " + newBooking.name + "!"], "success");
        }
    });
});

/* ---------------------------------------------------------
   Validates a booking object and returns an array of
   meaningful error messages (empty array = no errors)
--------------------------------------------------------- */
function validateBooking(booking) {
    var errors = [];

    if (booking.name === "") {
        errors.push("Please enter your full name.");
    }

    if (booking.studentId === "") {
        errors.push("Please enter your student ID.");
    } else if (isNaN(booking.studentId)) {
        errors.push("Student ID must contain numbers only.");
    }

    if (booking.email === "") {
        errors.push("Please enter your university email.");
    } else if (booking.email.indexOf("@") === -1) {
        errors.push("Please enter a valid email address.");
    }

    if (booking.room === "") {
        errors.push("Please select a study room.");
    }

    if (booking.date === "") {
        errors.push("Please choose a booking date.");
    } else {
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        var chosenDate = new Date(booking.date);

        if (chosenDate < today) {
            errors.push("Booking date cannot be in the past.");
        }
    }

    if (booking.timeSlot === "") {
        errors.push("Please select a time slot.");
    }

    if (booking.groupSize === "") {
        errors.push("Please enter the number of people in your group.");
    } else if (isNaN(booking.groupSize) || Number(booking.groupSize) <= 0) {
        errors.push("Group size must be a number greater than 0.");
    } else if (Number(booking.groupSize) > 10) {
        errors.push("Group size cannot be more than 10 people per room.");
    }

    if (booking.purpose === "") {
        errors.push("Please enter the purpose of the booking.");
    }

    if (!booking.agreedToTerms) {
        errors.push("You must agree to the library rules before booking.");
    }

    // Check the room is not already booked for the same date and time
    if (isRoomAlreadyBooked(booking)) {
        errors.push("That room is already booked for the selected date and time. Please choose another slot.");
    }

    return errors;
}

/* ---------------------------------------------------------
   Checks the bookingsList array for a clashing booking
--------------------------------------------------------- */
function isRoomAlreadyBooked(booking) {
    for (var i = 0; i < bookingsList.length; i++) {
        var existing = bookingsList[i];
        if (
            existing.room === booking.room &&
            existing.date === booking.date &&
            existing.timeSlot === booking.timeSlot
        ) {
            return true;
        }
    }
    return false;
}

/* ---------------------------------------------------------
   Adds a booking to the array and refreshes the summary
   list on the page (DOM manipulation)
--------------------------------------------------------- */
function addBooking(booking) {
    bookingsList.push(booking);
    renderBookingsList();
}

/* ---------------------------------------------------------
   Builds (or rebuilds) a simple list of bookings below the
   form, created entirely from JavaScript.
--------------------------------------------------------- */
function renderBookingsList() {
    var outputSection = document.getElementById("bookingsOutput");

    // Create the output section once, the first time it's needed
    if (!outputSection) {
        outputSection = document.createElement("section");
        outputSection.id = "bookingsOutput";

        var heading = document.createElement("h2");
        heading.textContent = "Confirmed Bookings";
        outputSection.appendChild(heading);

        var list = document.createElement("ul");
        list.id = "bookingsList";
        outputSection.appendChild(list);

        var form = document.getElementById("bookingForm");
        form.parentNode.appendChild(outputSection);
    }

    var listElement = document.getElementById("bookingsList");
    listElement.innerHTML = "";

    for (var i = 0; i < bookingsList.length; i++) {
        var b = bookingsList[i];
        var item = document.createElement("li");
        item.textContent =
            b.name + " (" + b.studentId + ") - " + b.room + " on " + b.date +
            ", " + b.timeSlot + " - Group of " + b.groupSize;
        listElement.appendChild(item);
    }
}

/* ---------------------------------------------------------
   Displays messages in the statusMessage div that already
   exists in booking.html
--------------------------------------------------------- */
function displayStatusMessage(messages, type) {
    var statusBox = document.getElementById("statusMessage");
    statusBox.innerHTML = "";
    statusBox.className = type; // "error" or "success" - style these in CSS

    var list = document.createElement("ul");
    for (var i = 0; i < messages.length; i++) {
        var item = document.createElement("li");
        item.textContent = messages[i];
        list.appendChild(item);
    }
    statusBox.appendChild(list);
}