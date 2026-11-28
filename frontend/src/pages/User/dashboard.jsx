import { Link, useNavigate } from 'react-router-dom';

function UserDashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('loggedUser') || 'null');

    function logout() {
        localStorage.removeItem('loggedUser');
        navigate('/');
    }

    return (
        <div className="min-h-screen bg-slate-100">
            <nav className="bg-blue-700 text-white p-5 flex justify-between items-center">
                <h1 className="text-2xl font-bold">RentEase</h1>
                <button onClick={logout}
                    className="bg-red-500 px-5 py-2 rounded-lg hover:bg-red-600">
                    Logout
                </button>
            </nav>

            <main className="p-6 md:p-10">
                <h1 className="text-3xl font-bold">
                    Welcome, {user?.name || 'User'}!
                </h1>
                <p className="text-gray-500 mt-2">
                    Find and book your perfect rental house.
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                    <Link to="/houses"
                        className="bg-white p-7 rounded-xl shadow hover:shadow-lg transition">
                        <div className="text-4xl">🏠</div>
                        <h2 className="text-xl font-bold mt-4">Available Houses</h2>
                        <p className="text-gray-500 mt-2">Explore rental properties.</p>
                    </Link>

                    <Link to="/mybookings"
                        className="bg-white p-7 rounded-xl shadow hover:shadow-lg transition">
                        <div className="text-4xl">📋</div>
                        <h2 className="text-xl font-bold mt-4">My Bookings</h2>
                        <p className="text-gray-500 mt-2">View your booking details.</p>
                    </Link>

                    <Link to="/profile"
                        className="bg-white p-7 rounded-xl shadow hover:shadow-lg transition">
                        <div className="text-4xl">👤</div>
                        <h2 className="text-xl font-bold mt-4">My Profile</h2>
                        <p className="text-gray-500 mt-2">View your account details.</p>
                    </Link>
                </div>
            </main>
        </div>
    );
}

export default UserDashboard;
