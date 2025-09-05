import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-[#512929] text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-6">🍽️ Waiter</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/waiter/home" className="hover:bg-[#6a3b3b] p-2 rounded">🏠 Home</Link>
        <Link to="/waiter/new-order" className="hover:bg-[#6a3b3b] p-2 rounded">➕ New Order</Link>
        <Link to="/waiter/history" className="hover:bg-[#6a3b3b] p-2 rounded">📜 Order History</Link>
        <Link to="/login" className="hover:bg-[#6a3b3b] p-2 rounded">🚪 Logout</Link>
      </nav>
    </div>
  );
}

export default Sidebar;
