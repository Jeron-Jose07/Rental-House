const Booking = require("../models/booking");
const House = require("../models/house");

// Create Booking
const createbooking = async (req, res, next) => {
    try {

        const { houseId, bookingDate, message } = req.body;

        if (!houseId || !bookingDate) {
            return res.status(400).json({
                success: false,
                message: "House ID and booking date are required"
            });
        }

        const date = new Date(bookingDate);

        if (isNaN(date.getTime()) || date < new Date(new Date().setHours(0, 0, 0, 0))) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid future booking date"
            });
        }

        const house = await House.findById(houseId);

        if (!house) {
            return res.status(404).json({
                success: false,
                message: "House not found"
            });
        }

        if (!house.isAvailable) {
            return res.status(400).json({
                success: false,
                message: "This house is not available"
            });
        }

        const existingBooking = await Booking.findOne({
            user: req.user.id,
            house: houseId,
            status: { $in: ["pending", "approved"] }
        });

        if (existingBooking) {
            return res.status(400).json({
                success: false,
                message: "You already have an active booking for this house"
            });
        }

        const booking = await Booking.create({
            user: req.user.id,
            house: houseId,
            bookingDate: date,
            message
        });

        res.status(201).json({
            success: true,
            message: "Booking request submitted successfully",
            data: booking
        });

    } catch (error) {
        next(error);
    }
};


// Get Logged-in User Bookings
const getmybookings = async (req, res, next) => {
    try {

        const bookings = await Booking.find({
            user: req.user.id
        })
        .populate("house")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: bookings
        });

    } catch (error) {
        next(error);
    }
};


// Admin - Get All Bookings
const getallbookings = async (req, res, next) => {
    try {

        const bookings = await Booking.find()
            .populate("user", "name email")
            .populate("house")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: bookings
        });

    } catch (error) {
        next(error);
    }
};


// Admin - Update Booking Status
const updatebookingstatus = async (req, res, next) => {
    try {

        const { status } = req.body;

        if (!["pending", "approved", "rejected"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid booking status"
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "Booking not found"
            });
        }

        booking.status = status;

        await booking.save();

        res.status(200).json({
            success: true,
            message: "Booking status updated successfully",
            data: booking
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createbooking,
    getmybookings,
    getallbookings,
    updatebookingstatus
};
