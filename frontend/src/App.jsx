import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/User/login';
import Register from './pages/User/register';
import Dashboard from './pages/User/dashboard';
import Profile from './pages/User/profile';
import AvailableHouses from './pages/User/availablehouses';
import Booking from './pages/User/booking';
import MyBookings from './pages/User/mybookings';

import Adminlogin from './pages/Admin/adminlogin';
import Admin from './pages/Admin/adminlayout';
import AdminDashboard from './pages/Admin/dashboard';
import AddHouse from './pages/Admin/addhouse';
import ManageHouses from './pages/Admin/managehouses';
import UserDetails from './pages/Admin/userDetails';
import AdminSettings from './pages/Admin/settings';

import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/houses" element={<AvailableHouses />} />
                <Route path="/booking/:id" element={<Booking />} />
                <Route path="/mybookings" element={<MyBookings />} />


                <Route path="/admin-login" element={<Adminlogin />} />

                <Route path="/admin" element={<Admin />}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="addhouse"element={<AddHouse />}/>
                    <Route path="managehouses"element={<ManageHouses />}/>
                    <Route path="userdetails"element={<UserDetails />}/>
                    <Route path="settings"element={<AdminSettings />}/>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
