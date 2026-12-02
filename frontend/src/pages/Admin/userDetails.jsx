import { useEffect, useState } from "react";
import API from "../../components/api";

function UserDetails() {

    const [userdata, setUserdata] = useState([]);

    useEffect(() => {

        const getdata = async () => {

            try {
                const token = localStorage.getItem("token");
                const response = await API.get("/api/users/getUsers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if(response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }
            } catch(error) {
                console.error(error.response?.data || error.message);
            }
        }
        getdata();
    }, []);
    return (
        <div className="bg-amber-200 min-h-screen w-full p-5">
            <h1 className="text-2xl font-bold mb-5">
                Admin Dashboard - User Details
            </h1>
            <table className="bg-white border-amber-500 m-5 border-2 w-[90%]">
                <thead className="border-b-2 bg-gray-200">
                    <tr>
                        <th className="border-r-2 p-2">S.no</th>
                        <th className="border-r-2 p-2">User ID</th>
                        <th className="border-r-2 p-2">Name</th>
                        <th className="border-r-2 p-2">Email</th>
                        <th className="border-r-2 p-2">Age</th>
                        <th className="p-2">Role</th>
                    </tr>
                </thead>
                <tbody>
                    {userdata.map((user, index) => (
                        <tr key={user._id} className="border-b-2">
                            <td className="border-r-2 pl-3 p-2">{index + 1}</td>
                            <td className="border-r-2 pl-3 p-2">{user._id}</td>
                            <td className="border-r-2 pl-3 p-2">{user.name}</td>
                            <td className="border-r-2 pl-3 p-2">{user.email}</td>
                            <td className="border-r-2 pl-3 p-2">{user.age}</td>
                            <td className="pl-3 p-2">{user.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserDetails;
