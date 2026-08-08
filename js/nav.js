/* ===================================================================
   Library Study Room Booking System
   Site-Wide Navigation & Small Interactions
   Author: Rayaan (Josue)
   Role: JavaScript DOM & Validation Lead

   Runs on every page (index, booking, about, contact) to highlight
   the current page in the nav menu and show the current year in
   the footer, without hardcoding it in every HTML file.
   =================================================================== */

document.addEventListener("DOMContentLoaded", function () {

    highlightActiveNavLink();
    showCurrentYear();

});

/* ---------------------------------------------------------
   Looks at the current page's file name and adds an
   "active" class to the matching link in the nav menu.
--------------------------------------------------------- */
function highlightActiveNavLink() {
    var currentPage = window.location.pathname.split("/").pop();

    // Default to index.html if the path is empty (e.g. root URL)
    if (currentPage === "") {
        currentPage = "index.html";
    }

    var navLinks = document.querySelectorAll("nav a");

    for (var i = 0; i < navLinks.length; i++) {
        var linkPage = navLinks[i].getAttribute("href");

        if (linkPage === currentPage) {
            navLinks[i].classList.add("active");
        }
    }
}

/* ---------------------------------------------------------
   Fills in an element with id="currentYear" (if present on
   the page) so the footer copyright year updates automatically.
--------------------------------------------------------- */
function showCurrentYear() {
    var yearElement = document.getElementById("currentYear");

    if (yearElement) {
        var today = new Date();
        yearElement.textContent = today.getFullYear();
    }
}