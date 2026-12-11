const express = require("express");
const router = express.Router();

const {
    createbooking,
    getmybookings,
    getallbookings,
    updatebookingstatus
} = require("../controller/bookingController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

// User - Create Booking
router.post(
    "/createbooking",
    authmiddleware,
    createbooking
);

// User - View Own Bookings
router.get(
    "/mybookings",
    authmiddleware,
    getmybookings
);

// Admin - View All Bookings
router.get(
    "/getallbookings",
    authmiddleware,
    authorizedrole("admin"),
    getallbookings
);

// Admin - Update Booking Status
router.patch(
    "/updatebooking/:id",
    authmiddleware,
    authorizedrole("admin"),
    updatebookingstatus
);

module.exports = router;
