import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import API from "../../components/api";

function Dashboard() {

    const location = useLocation();
    const navigate = useNavigate();

    const [userdata, setUserdata] = useState("");

    useEffect(() => {
        setUserdata(location.state);
    }, []);

    const checkendpoint = async () => {
        try {
            const response = await API.get("/api/houses");
            console.log(response.data);
            alert("API Connected Successfully");
        }
        catch (error) {
            console.log(error);
            alert("API Connection Failed");
        }
    }


    return (
        <div className="min-h-screen bg-green-100 p-8">

            <h1 className="text-3xl font-bold text-center mb-6">
                User Dashboard
            </h1>

            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">

                <h2 className="text-xl font-bold mb-4">
                    Welcome!
                </h2>

                <p className="mb-3">
                    Username: {userdata?.name}
                </p>

                <p className="mb-3">
                    Email: {userdata?.email}
                </p>

                <button
                    onClick={checkendpoint}
                    className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
                >
                    Check API
                </button>

                <button
                    onClick={logout}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Dashboard;
