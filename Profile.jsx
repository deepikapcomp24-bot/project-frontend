import { useEffect, useState } from "react";
import API from "../api/api";

function Profile() {
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch profile data from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/users/profile");
        setUser(res.data);
        setFormData({
          name: res.data.name || "",
          phone: res.data.phone || "",
          place: res.data.place || "",
          age: res.data.age || "",
          education: res.data.education || "",
          profileImage: res.data.profileImage || "",
        });
      } catch (error) {
        console.error("Failed to load profile", error);
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Handle input changes in edit mode
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle profile image upload via Cloudinary
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "YOUR_UPLOAD_PRESET"); // Replace with your preset

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload",
        { method: "POST", body: data }
      );
      const imgData = await res.json();
      setFormData({ ...formData, profileImage: imgData.secure_url });
    } catch (err) {
      console.error("Image upload failed", err);
      alert("Failed to upload image");
    }
  };

  // Save profile changes
  const updateProfile = async () => {
    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        place: formData.place,
        age: Number(formData.age),
        education: formData.education,
        profileImage: formData.profileImage,
      };
      const res = await API.put("/users/profile", payload);
      setUser(res.data);
      setEdit(false);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Update failed", error);
      alert("Profile update failed");
    }
  };

  if (loading)
    return <p className="text-center mt-20 text-gray-500 text-lg">Loading...</p>;

  return (
    <div className="min-h-screen bg-[#f9f5f0] flex justify-center items-start py-12 px-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-lg p-8">
        {/* Profile Image */}
        <div className="flex justify-center -mt-16 mb-6">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#4b3b32] shadow-lg">
            <img
              src={user.profileImage || "https://via.placeholder.com/150"}
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {!edit ? (
          <>
            {/* User Info */}
            <h2 className="text-2xl font-bold text-center text-[#4b3b32] mb-2">{user.name}</h2>
            <p className="text-center text-gray-500 mb-6">{user.email}</p>

            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between">
                <span className="font-medium">Phone:</span>
                <span>{user.phone || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Place:</span>
                <span>{user.place || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Age:</span>
                <span>{user.age || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Education:</span>
                <span>{user.education || "-"}</span>
              </div>
            </div>

            {/* Rental History */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-[#4b3b32] mb-2">Rental History</h3>
              {user.rentals && user.rentals.length > 0 ? (
                user.rentals.map((rental) => (
                  <div key={rental._id} className="flex justify-between p-2 border-b border-gray-200">
                    <span>{rental.bookTitle}</span>
                    <span>{new Date(rental.rentedAt).toLocaleDateString()}</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No rentals yet.</p>
              )}
            </div>

            <button
              onClick={() => setEdit(true)}
              className="mt-8 w-full bg-[#4b3b32] hover:bg-[#3a2f28] text-white font-semibold py-2 rounded-xl transition"
            >
              Edit Profile
            </button>
          </>
        ) : (
          <>
            {/* Edit Form */}
            <div className="grid grid-cols-1 gap-4">
              {["name", "phone", "place", "age", "education"].map((field) => (
                <input
                  key={field}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#4b3b32] focus:outline-none transition"
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                />
              ))}

              {/* Image Upload */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-2"
              />
            </div>

            <button
              onClick={updateProfile}
              className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-xl transition"
            >
              Save Changes
            </button>

            <button
              onClick={() => setEdit(false)}
              className="mt-3 w-full bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-xl transition"
            >
              Cancel
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Profile;
