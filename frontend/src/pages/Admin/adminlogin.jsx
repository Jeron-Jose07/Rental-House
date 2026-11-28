import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e) {
        e.preventDefault();

        if (
            username === 'admin' &&
            password === 'admin123'
        ) {
            localStorage.setItem('adminLogin', 'true');

            alert('Admin Login Successful!');

            navigate('/admin');
        } else {
            alert('Invalid Admin Username or Password!');
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-800 to-blue-950 p-4">

            <form
                onSubmit={handleSubmit}
                className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl"
            >

                <div className="text-center mb-7">
                    <div className="text-5xl mb-3">🔐</div>

                    <h1 className="text-3xl font-bold text-blue-700">
                        RentEase
                    </h1>

                    <h2 className="text-xl font-semibold mt-3">
                        Admin Login
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Administrator Access
                    </p>
                </div>

                <label className="block font-medium mb-2">
                    Admin Username
                </label>

                <input
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    placeholder="Enter admin username"
                    className="w-full border p-3 rounded-lg mb-5"
                    required
                />

                <label className="block font-medium mb-2">
                    Password
                </label>

                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full border p-3 rounded-lg mb-6"
                    required
                />

                <button
                    type="submit"
                    className="w-full bg-blue-700 text-white p-3 rounded-lg font-semibold hover:bg-blue-800"
                >
                    Admin Login
                </button>

                <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="w-full text-blue-600 mt-5 font-semibold"
                >
                    ← Back to User Login
                </button>

            </form>
        </div>
    );
}

export default AdminLogin;
