// // src/pages/AdminPanel.jsx
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function AdminPanel() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const { data } = await axios.get("http://localhost:8000/api/users", { withCredentials: true });
//         setUsers(data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching users:", error);
//         setLoading(false);
//       }
//     };
//     fetchUsers();
//   }, []);

//   if (loading) return <div className="text-white">Loading...</div>;

//   return (
//     <div className="p-6 text-white">
//       <h1 className="text-2xl font-bold mb-4">Admin Panel - User List</h1>
//       <table className="w-full border border-gray-700 text-left">
//         <thead>
//           <tr className="bg-gray-800">
//             <th className="p-2 border-b">Name</th>
//             <th className="p-2 border-b">Email</th>
//             <th className="p-2 border-b">Admin</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map((user) => (
//             <tr key={user._id} className="border-t border-gray-700">
//               <td className="p-2">{user.name}</td>
//               <td className="p-2">{user.email}</td>
//               <td className="p-2">{user.isAdmin ? "Yes" : "No"}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }


import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await axios.get("/api/users", {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await axios.delete(`http://localhost:8000/api/users/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      fetchUsers(); // Refresh the list
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="max-w-6xl mt-30 mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Admin Panel</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-200">
          <thead className="bg-black">
            <tr>
              <th className="py-3 px-4 border-b text-left">Name</th>
              <th className="py-3 px-4 border-b text-left">Email</th>
              <th className="py-3 px-4 border-b text-left">Admin</th>
              <th className="py-3 px-4 border-b text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="hover:bg-gray-50 hover:text-black">
                <td className="py-3 px-4 border-b">{u.name}</td>
                <td className="py-3 px-4 border-b">{u.email}</td>
                <td className="py-3 px-4 border-b">{u.isAdmin ? "Yes" : "No"}</td>
                <td className="py-3 px-4 border-b">
                  <button
                    onClick={() => deleteUser(u._id)}
                    className="text-white bg-black hover:bg-red-600 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                  {/* You can add edit logic here if needed */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
