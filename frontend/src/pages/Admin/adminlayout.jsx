import { Link, Outlet } from "react-router-dom";

function Adminlayout() {
    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-600 p-4 flex gap-8 text-white">
                <Link to="Admindashboard">Admindashboard</Link>
                <Link to="addhouse">Add House</Link>
                <Link to="managehouses">Manage Houses</Link>
                <Link to="userdetails">User Details</Link>
                <Link to="Settings">Settings</Link>
            </nav>
            <div className="p-6">
                <Outlet />
            </div>
        </div>
    );
}

export default Adminlayout;
