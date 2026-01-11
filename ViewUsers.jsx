import { useEffect, useState } from "react";
import API from "../api/api";

function ViewUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Use token from localStorage
  const token = localStorage.getItem("token");

  // ✅ Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // ✅ Ensure array is returned
      setUsers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Fetch Users Error:", err);

      // ✅ Better error handling
      setError(
        err.response?.data?.message ||
        err.message ||
        "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Block / Unblock user
  const toggleBlock = async (id, isBlocked) => {
    if (!window.confirm(`Are you sure you want to ${isBlocked ? "unblock" : "block"} this user?`)) return;

    try {
      await API.patch(`/admin/users/block/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error("Block/Unblock Error:", err);
      alert(err.response?.data?.message || "Action failed");
    }
  };

  // ✅ Delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await API.delete(`/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      console.error("Delete User Error:", err);
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <p>Loading users...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Registered Users</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#f0f0f0" }}>
            <tr>
              <th>Name</th>
              <th>Place</th>
              <th>Education</th>
              <th>Age</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} style={{ backgroundColor: user.isBlocked ? "#ffe6e6" : "white" }}>
                <td>{user.name}</td>
                <td>{user.place}</td>
                <td>{user.education}</td>
                <td>{user.age}</td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.isBlocked ? "Blocked" : "Active"}</td>
                <td>
                  <button
                    onClick={() => toggleBlock(user._id, user.isBlocked)}
                    style={{
                      padding: "4px 8px",
                      marginRight: "5px",
                      cursor: "pointer",
                      backgroundColor: user.isBlocked ? "green" : "red",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                    }}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>

                  <button
                    onClick={() => deleteUser(user._id)}
                    style={{
                      padding: "4px 8px",
                      cursor: "pointer",
                      backgroundColor: "gray",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewUsers;
