<?php
// process.php - handles the booking form submission
// Leonard - PHP, Database, Testing & Integration

require_once 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] != 'POST') {
    die('Invalid request method');
}

// get the form data
$studentName = trim($_POST['studentName']);
$studentID = trim($_POST['studentID']);
$email = trim($_POST['email']);
$room = trim($_POST['room']);
$bookingDate = trim($_POST['bookingDate']);
$timeSlot = trim($_POST['timeSlot']);
$groupSize = trim($_POST['groupSize']);
$purpose = trim($_POST['purpose']);
$terms = isset($_POST['terms']) ? 1 : 0;

// equipment is a checkbox array so we need to combine it into one string
if (isset($_POST['equipment'])) {
    $equipment = implode(',', $_POST['equipment']);
} else {
    $equipment = '';
}

// basic validation - check required fields
$errors = array();

if (empty($studentName)) {
    $errors[] = 'Please enter your name';
}
if (empty($studentID)) {
    $errors[] = 'Please enter your student ID';
}
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email';
}
if (empty($room)) {
    $errors[] = 'Please select a room';
}
if (empty($bookingDate)) {
    $errors[] = 'Please select a date';
}
if (empty($timeSlot)) {
    $errors[] = 'Please select a time slot';
}
if (empty($groupSize) || $groupSize < 1 || $groupSize > 10) {
    $errors[] = 'Group size must be between 1 and 10';
}
if ($terms != 1) {
    $errors[] = 'You must agree to the terms';
}

// if there are errors, show them and stop
if (count($errors) > 0) {
    echo '<h2>There were some errors with your booking:</h2><ul>';
    foreach ($errors as $e) {
        echo '<li>' . htmlspecialchars($e) . '</li>';
    }
    echo '</ul>';
    echo '<a href="booking.html">Go back</a>';
    exit();
}

// insert into database using prepared statement (so its safe from sql injection)
$sql = "INSERT INTO bookings (student_name, student_id, email, room, booking_date, time_slot, group_size, purpose, equipment, terms_agreed) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param('sssssssssi', $studentName, $studentID, $email, $room, $bookingDate, $timeSlot, $groupSize, $purpose, $equipment, $terms);

if ($stmt->execute()) {
    echo '<h2>Booking Confirmed!</h2>';
    echo '<p>Thanks ' . htmlspecialchars($studentName) . ', your booking has been saved.</p>';
    echo '<p>Room: ' . htmlspecialchars($room) . '<br>';
    echo 'Date: ' . htmlspecialchars($bookingDate) . '<br>';
    echo 'Time: ' . htmlspecialchars($timeSlot) . '</p>';
    echo '<a href="index.html">Back to home</a>';
} else {
    echo 'Something went wrong, please try again.';
}

$stmt->close();
$conn->close();
?>