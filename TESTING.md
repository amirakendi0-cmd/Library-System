# Testing Notes - Leonard

Things I tested for the booking system before pushing:

## Setup
- Imported database.sql into MySQL, table got created fine
- Updated db_connect.php with my local database name
- Checked booking.html form action goes to process.php
- Checked the input names in booking.html match what process.php is expecting (studentName, studentID, email, room, bookingDate, timeSlot, groupSize, purpose, equipment, terms)

## Things I tried
- Filled the form correctly -> got the confirmation message and checked the row was added in the database
- Left name blank -> got error message, nothing added to db
- Put a wrong email like "test123" -> got rejected
- Put group size as 0 and as 15 -> both rejected (should be 1-10)
- Didn't tick the agree to terms box -> rejected
- Selected more than one equipment checkbox -> saved correctly as comma separated in the db
- Tried typing some html/script tags into the purpose box -> didn't break the page, got escaped properly
- Tried an sql injection type string in the student ID field -> nothing bad happened, prepared statements handled it

## Still need to do
- Test again once everyone's parts are merged together
- Check CSS doesn't mess up the confirmation/error pages
- Check with Rayaan's JS validation on at the same time
- Final check before we submit