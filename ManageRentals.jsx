import { useEffect, useState } from "react";
import API from "../api/api";

function ManageRentals() {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchRentals = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await API.get("/admin/rentals", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRentals(res.data || []);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to fetch rentals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, []);

  const markReturned = async (id) => {
    if (!window.confirm("Mark this book as returned?")) return;
    try {
      await API.put(`/admin/rentals/${id}/return`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchRentals();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to mark as returned");
    }
  };

  if (loading) return <p>Loading rentals...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Manage Rentals</h1>
      {rentals.length === 0 ? (
        <p>No rentals found.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ backgroundColor: "#f0f0f0" }}>
            <tr>
              <th>User</th>
              <th>Book</th>
              <th>Rented On</th>
              <th>Return Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {rentals.map((rental) => (
              <tr key={rental._id}>
                <td>{rental.user?.name || "N/A"} ({rental.user?.email || "N/A"})</td>
                <td>{rental.book?.title || "N/A"}</td>
                <td>{new Date(rental.rentedAt).toLocaleDateString()}</td>
                <td>{rental.returnDate ? new Date(rental.returnDate).toLocaleDateString() : "Not returned"}</td>
                <td>{rental.status}</td>
                <td>
                  {rental.status === "rented" && (
                    <button
                      onClick={() => markReturned(rental._id)}
                      style={{
                        padding: "4px 8px",
                        cursor: "pointer",
                        backgroundColor: "green",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                      }}
                    >
                      Mark Returned
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ManageRentals;
