function AdminDashboard() {
    const houses = JSON.parse(localStorage.getItem('houses') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

    const stats = [
        { title: 'Total Houses', count: houses.length, color: 'text-blue-600' },
        { title: 'Total Users', count: users.length, color: 'text-green-600' },
        { title: 'Total Bookings', count: bookings.length, color: 'text-orange-600' }
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-gray-500 mt-2">Welcome to RentEase Admin Panel</p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {stats.map(item => (
                    <div key={item.title}
                        className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-gray-500">{item.title}</h2>
                        <p className={`text-4xl font-bold mt-3 ${item.color}`}>
                            {item.count}
                        </p>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl p-6 mt-8 shadow-sm">
                <h2 className="text-xl font-bold mb-4">Recent Bookings</h2>

                {bookings.length === 0 ? (
                    <p className="text-gray-500">No bookings available.</p>
                ) : (
                    bookings.slice(-5).reverse().map(item => (
                        <div key={item.id}
                            className="border-b py-4 flex flex-wrap justify-between gap-2">
                            <div>
                                <p className="font-semibold">{item.houseName}</p>
                                <p className="text-sm text-gray-500">{item.userEmail}</p>
                            </div>
                            <span className="text-orange-600">{item.status}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default AdminDashboard;
