import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../../components/api";

function Booking() {

    const navigate = useNavigate();
    const location = useLocation();

    const [bookingdata, setBookingdata] = useState({
        houseId: location.state?.houseId || "",
        houseName: location.state?.houseName || "",
        address: location.state?.address || "",
        rent: location.state?.rent || "",
        bookingDate: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    const handleChange = (e) => {
        setBookingdata({
            ...bookingdata,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!bookingdata.houseId) {
            alert("Please select a house first");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post(
                "/api/bookings/createbooking",
                {
                    houseId: bookingdata.houseId,
                    bookingDate: bookingdata.bookingDate,
                    message: bookingdata.message
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message || "Booking request submitted successfully");

            navigate("/mybookings");

        } catch (error) {
            alert(error.response?.data?.message || "Booking failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-green-100 flex justify-center items-center p-5">

            <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-lg">

                <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
                    House Booking
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block font-semibold mb-1">
                            House ID
                        </label>
                        <input
                            type="text"
                            name="houseId"
                            value={bookingdata.houseId}
                            onChange={handleChange}
                            placeholder="Enter House ID"
                            required
                            className="w-full border p-3 rounded-lg"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">
                            House Name
                        </label>
                        <input
                            type="text"
                            name="houseName"
                            value={bookingdata.houseName}
                            onChange={handleChange}
                            placeholder="House Name"
                            readOnly
                            className="w-full border p-3 rounded-lg bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">
                            Address
                        </label>
                        <input
                            type="text"
                            name="address"
                            value={bookingdata.address}
                            readOnly
                            placeholder="House Address"
                            className="w-full border p-3 rounded-lg bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">
                            Monthly Rent
                        </label>
                        <input
                            type="text"
                            name="rent"
                            value={bookingdata.rent}
                            readOnly
                            placeholder="Monthly Rent"
                            className="w-full border p-3 rounded-lg bg-gray-100"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">
                            Booking Date
                        </label>
                        <input
                            type="date"
                            name="bookingDate"
                            value={bookingdata.bookingDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split("T")[0]}
                            required
                            className="w-full border p-3 rounded-lg"
                        />
                    </div>

                    <div>
                        <label className="block font-semibold mb-1">
                            Message
                        </label>
                        <textarea
                            name="message"
                            value={bookingdata.message}
                            onChange={handleChange}
                            placeholder="Enter your message"
                            rows="3"
                            className="w-full border p-3 rounded-lg"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400"
                    >
                        {loading ? "Submitting..." : "Confirm Booking"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/availablehouses")}
                        className="w-full bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600"
                    >
                        Back to Houses
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Booking;
