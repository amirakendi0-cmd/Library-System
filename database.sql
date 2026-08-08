-- database.sql
-- Leonard - database setup for library booking system

CREATE DATABASE IF NOT EXISTS library_booking;
USE library_booking;

DROP TABLE IF EXISTS bookings;

CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    student_id VARCHAR(50) NOT NULL,
    email VARCHAR(150) NOT NULL,
    room VARCHAR(50) NOT NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(50) NOT NULL,
    group_size INT NOT NULL,
    purpose TEXT,
    equipment VARCHAR(255),
    terms_agreed TINYINT(1) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- some sample data for testing
INSERT INTO bookings (student_name, student_id, email, room, booking_date, time_slot, group_size, purpose, equipment, terms_agreed)
VALUES
('Jane Doe', 'STU1001', 'jane.doe@university.edu', 'Room A101', '2026-08-15', '10:00 - 12:00', 3, 'Group project discussion', 'Projector,Whiteboard', 1),
('John Smith', 'STU1002', 'john.smith@university.edu', 'Discussion Room', '2026-08-16', '14:00 - 16:00', 5, 'Exam revision', 'Power Sockets', 1);