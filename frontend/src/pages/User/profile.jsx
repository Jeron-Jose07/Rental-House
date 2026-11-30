import { useNavigate } from 'react-router-dom';

function Profile() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('loggedUser') || 'null');

    if (!user) {
        return (
            <div className="p-10 text-center">
                <h2 className="text-xl font-bold">Please login first.</h2>
                <button onClick={() => navigate('/')}
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg mt-4">
                    Login
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-10">
            <button onClick={() => navigate('/dashboard')}
                className="text-blue-600 mb-6">← Back to Dashboard</button>

            <div className="bg-white max-w-xl mx-auto p-8 rounded-2xl shadow">
                <div className="text-5xl text-center">👤</div>
                <h1 className="text-2xl font-bold text-center mt-4">My Profile</h1>

                <div className="mt-8 space-y-4">
                    <p><strong>Name:</strong> {user.name}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                </div>
            </div>
        </div>
    );
}

export default Profile;
