import API from "../../components/api";
import { useState, useEffect } from "react";

function AdminDashboard() {

    const [usedata, setUserdata] = useState([]);

    useEffect(() => {

        const getUsers = async () => {
            try {
                const response = await API.get("/api/users/getusers");

                if (response.data.success === true) {
                    setUserdata(response.data.users);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response?.data?.message || error.message);
            }
        };

        getUsers();

    }, []);

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>
            <h2 className="text-xl font-semibold mb-4">Registered Users</h2>

            <div className="overflow-x-auto">
                <table className="w-full border-collapse bg-white shadow-lg">
                    <thead>
                        <tr className="bg-blue-600 text-white">
                            <th className="border p-3">SI.No</th>
                            <th className="border p-3">User ID</th>
                            <th className="border p-3">Name</th>
                            <th className="border p-3">Email</th>
                            <th className="border p-3">Age</th>
                        </tr>
                    </thead>

                    <tbody>
                        {usedata.map((user, index) => (
                            <tr key={user._id} className="text-center hover:bg-gray-100">
                                <td className="border p-3">{index + 1}</td>
                                <td className="border p-3">{user._id}</td>
                                <td className="border p-3">{user.name}</td>
                                <td className="border p-3">{user.email}</td>
                                <td className="border p-3">{user.age}</td>
                            </tr>

                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default AdminDashboard;
