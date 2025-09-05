import { useEffect, useState } from "react";
import axios from "axios";
import "./UserManagement.css"; // import css

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "waiter" });
  const [editId, setEditId] = useState(null);

  // Fetch Users
  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/admin/users");
    setUsers(res.data);
  };

  useEffect(() => { fetchUsers(); }, []);

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`http://localhost:5000/api/admin/users/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/api/admin/users", form);
    }
    setForm({ name: "", email: "", password: "", role: "waiter" });
    fetchUsers();
  };

  // Delete User
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/admin/users/${id}`);
    fetchUsers();
  };

  // Edit User
  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, password: "", role: user.role });
    setEditId(user._id);
  };

  return (
    <div className="user-management">
      <h2>User Management</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="user-form">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        {!editId && (
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        )}
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="manager">Manager</option>
          <option value="cook">Cook</option>
          <option value="waiter">Waiter</option>
        </select>
        <button type="submit">{editId ? "Update" : "Create"} User</button>
      </form>

      {/* Table */}
      <table className="user-table">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <button className="action-btn edit" onClick={() => handleEdit(u)}>Edit</button>
                <button className="action-btn delete" onClick={() => handleDelete(u._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserManagement;
