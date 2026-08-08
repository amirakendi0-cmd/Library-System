/* ===================================================================
   Library Study Room Booking System
   Reusable Utility Functions
   Author: Rayaan (Josue)
   Role: JavaScript DOM & Validation Lead

   These are small, reusable helper functions used across the site.
   Keeping them here avoids repeating the same logic in every script.
   =================================================================== */

/* ---------------------------------------------------------
   Capitalises the first letter of a string.
   Example: capitalizeFirstLetter("room a101") -> "Room a101"
--------------------------------------------------------- */
function capitalizeFirstLetter(text) {
    if (!text) {
        return "";
    }
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/* ---------------------------------------------------------
   Formats a date string (YYYY-MM-DD from an <input type="date">)
   into a more readable format, e.g. "08 Aug 2026"
--------------------------------------------------------- */
function formatDate(dateString) {
    if (!dateString) {
        return "";
    }

    var months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];

    var parts = dateString.split("-");
    var year = parts[0];
    var month = months[Number(parts[1]) - 1];
    var day = parts[2];

    return day + " " + month + " " + year;
}

/* ---------------------------------------------------------
   Checks whether a value is a positive whole number.
   Used for things like group size or student ID checks.
--------------------------------------------------------- */
function isPositiveNumber(value) {
    return !isNaN(value) && Number(value) > 0 && Number.isInteger(Number(value));
}

/* ---------------------------------------------------------
   Removes extra spaces from user input (e.g. "  John   Doe ")
--------------------------------------------------------- */
function cleanWhitespace(text) {
    return text.trim().replace(/\s+/g, " ");
}

/* ---------------------------------------------------------
   Counts how many bookings in an array belong to a given room.
   Demonstrates working with arrays of objects.
--------------------------------------------------------- */
function countBookingsByRoom(bookingsArray, roomName) {
    var count = 0;
    for (var i = 0; i < bookingsArray.length; i++) {
        if (bookingsArray[i].room === roomName) {
            count++;
        }
    }
    return count;
}