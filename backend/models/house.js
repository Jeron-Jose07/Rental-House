const mongoose = require("mongoose");

const houseSchema = new mongoose.Schema({

    houseName: {
        type: String,
        required: true
    },

    location: {
        type: String,
        required: true
    },

    rent: {
        type: Number,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    isAvailable: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("House", houseSchema);
