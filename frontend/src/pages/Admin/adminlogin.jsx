import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from "./components/api";

function Adminlogin() {

    const navigate = useNavigate();

    const [logindata, setFormdata] = useState({
        email: "",
        password: ""
    });

    function handleChange(e) {
        setFormdata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const handlesubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await API.post("/api/users/login", {
                ...logindata,
                role: "admin"
            });

            if (response.data.success === true) {

                alert("Admin Login Success!");

                navigate("/admin/Admindashboard", {
                    state: response.data.user
                });
            }

        }
        catch (error) {
            alert(error.response?.data?.message || "Admin Login Failed");
            console.log(error);
        }
    }

    return (
        <div className="min-h-screen bg-blue-100 flex justify-center items-center">

            <form onSubmit={handlesubmit}
                className="bg-white w-96 p-8 rounded-lg shadow-lg">

                <h1 className="text-2xl font-bold text-center mb-6">Admin Login </h1>

                <label className="block font-medium mb-2">
                    Email
                </label>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter admin email"
                    value={logindata.email}
                    onChange={handleChange}
                    className="w-full border p-2 rounded mb-4"
                    required
                />

                <label className="block font-medium mb-2">
                    Password
                </label>

                <input
                    type="password"
                    name="password"
                    placeholder="Enter admin password"
                    value={logindata.password}
                    onChange={handleChange}
                    className="w-full border p-2 rounded mb-5"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Admin Login
                </button>

                <p className="text-center mt-4">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="text-blue-600"
                    >
                        Back to User Login
                    </button>
                </p>

            </form>

        </div>
    );
}

export default Adminlogin;
