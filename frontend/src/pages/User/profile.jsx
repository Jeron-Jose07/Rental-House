import { useEffect, useState } from "react";
import API from "../../components/api";

function Profile() {

    const [userdata, setUserdata] = useState({});
    const [profilePhoto, setProfilePhoto] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    // Get user details
    const getUserDetails = async () => {
        try {
            const response = await API.get("/api/users/getuserbyid", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUserdata(response.data.data || response.data.user || response.data);

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Unable to get profile details");
        }
    };

    // Get profile photo from S3
    const getProfilePhoto = async () => {
        try {
            const response = await API.get("/api/users/get-profile-photo", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProfilePhoto(response.data.imageUrl);

        } catch (error) {
            console.log("Profile photo not available");
        }
    };

    useEffect(() => {
        if (token) {
            getUserDetails();
            getProfilePhoto();
        }
    }, []);

    // Select profile photo
    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    // Upload profile photo
    const handleUpload = async () => {

        if (!selectedFile) {
            alert("Please select a profile photo");
            return;
        }

        const formData = new FormData();
        formData.append("profilePhoto", selectedFile);

        try {
            setLoading(true);

            await API.post(
                "/api/users/upload-profile-photo",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Profile photo uploaded successfully!");

            setSelectedFile(null);
            await getProfilePhoto();

        } catch (error) {
            alert(error.response?.data?.message || "Photo upload failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-green-100 flex justify-center items-center p-5">

            <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-lg">

                <h1 className="text-3xl font-bold text-center text-green-700 mb-6">
                    My Profile
                </h1>

                {/* Profile Photo */}
                <div className="flex flex-col items-center mb-6">

                    {profilePhoto ? (
                        <img
                            src={profilePhoto}
                            alt="Profile"
                            className="w-32 h-32 rounded-full object-cover border-4 border-green-500"
                        />
                    ) : (
                        <div className="w-32 h-32 rounded-full bg-green-200 flex justify-center items-center text-4xl font-bold text-green-700">
                            {userdata.name?.charAt(0)?.toUpperCase() || "U"}
                        </div>
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="mt-4 text-sm"
                    />

                    <button
                        onClick={handleUpload}
                        disabled={loading}
                        className="mt-3 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                    >
                        {loading ? "Uploading..." : "Upload Photo"}
                    </button>

                </div>

                {/* User Details */}
                <div className="space-y-4">

                    <div>
                        <label className="block font-semibold text-gray-600">
                            Name
                        </label>
                        <p className="bg-gray-100 p-3 rounded-lg">
                            {userdata.name || "Not available"}
                        </p>
                    </div>

                    <div>
                        <label className="block font-semibold text-gray-600">
                            Email
                        </label>
                        <p className="bg-gray-100 p-3 rounded-lg">
                            {userdata.email || "Not available"}
                        </p>
                    </div>

                    <div>
                        <label className="block font-semibold text-gray-600">
                            Age
                        </label>
                        <p className="bg-gray-100 p-3 rounded-lg">
                            {userdata.age || "Not available"}
                        </p>
                    </div>

                    <div>
                        <label className="block font-semibold text-gray-600">
                            Role
                        </label>
                        <p className="bg-gray-100 p-3 rounded-lg capitalize">
                            {userdata.role || "user"}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Profile;
