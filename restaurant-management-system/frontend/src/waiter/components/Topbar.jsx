function Topbar({ waiterName }) {
  return (
    <div className="w-full bg-gray-100 p-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-semibold">Waiter Dashboard</h1>
      <div className="flex items-center gap-4">
        <button className="relative">
          🔔
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">
            2
          </span>
        </button>
        <span className="font-medium">Hello, {waiterName}</span>
      </div>
    </div>
  );
}

export default Topbar;
