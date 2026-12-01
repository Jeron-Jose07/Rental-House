import API from "../../components/api";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {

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
            const response = await API.post("/api/users/login", logindata);

            if (response.data.success === true) {
                alert("Login Success");

                navigate("/dashboard", {
                    state: response.data.user
                });
            }
        }
        catch (error) {
            alert(error.response?.data?.message || "Login Failed");
            console.log(error);
        }
    }

    return (
        <div className="min-h-screen bg-green-100 flex justify-center items-center">

            <form
                onSubmit={handlesubmit}
                className="bg-white w-96 p-8 rounded-lg shadow-lg"
            >

                <h1 className="text-2xl font-bold text-center mb-6">
                    User Login
                </h1>

                <label className="block font-medium mb-2">
                    Email
                </label>

                <input
                    className="w-full border p-2 rounded mb-4 outline-none focus:border-blue-500"
                    type="email"
                    placeholder="Enter email"
                    name="email"
                    value={logindata.email}
                    onChange={handleChange}
                    required
                />

                <label className="block font-medium mb-2">
                    Password
                </label>

                <input
                    className="w-full border p-2 rounded mb-5 outline-none focus:border-blue-500"
                    type="password"
                    placeholder="Enter password"
                    name="password"
                    value={logindata.password}
                    onChange={handleChange}
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                >
                    Login
                </button>

                <p className="text-center mt-4">
                    Don't have an account?
                    <button
                        type="button"
                        onClick={() => navigate("/register")}
                        className="text-blue-600 ml-1"
                    >
                        Register
                    </button>
                </p>

                <button
                    type="button"
                    onClick={() => navigate("/admin-login")}
                    className="w-full text-blue-600 mt-3"
                >
                    Admin Login
                </button>

            </form>
        </div>
    );
}

export default Login;
