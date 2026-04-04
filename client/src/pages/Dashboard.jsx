import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">

      {/* 🔹 Mobile Menu Button */}
      <button
        className="md:hidden fixed top-4 left-4 z-20 bg-gray-800 p-2 rounded-lg"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      {/* 🔹 Sidebar */}
      <aside
        className={`fixed md:static z-20 top-0 left-0 h-full w-64 bg-gray-800 p-6 transform ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition`}
      >
        <h1 className="text-2xl font-bold mb-8 text-pink-400">
          🛍️ Fashion Admin
        </h1>

        <nav className="space-y-4">
          <p className="hover:text-pink-400 cursor-pointer">Dashboard</p>
          <p className="hover:text-pink-400 cursor-pointer">Products</p>
          <p className="hover:text-pink-400 cursor-pointer">Orders</p>
          <p className="hover:text-pink-400 cursor-pointer">Customers</p>
        </nav>
      </aside>

      {/* 🔹 Main Content */}
      <div className="flex-1 flex flex-col">

        {/* 🔹 Topbar */}
        <nav className="flex justify-between items-center px-6 py-4 bg-gray-800 border-b border-gray-700">
          <h2 className="text-xl md:text-2xl font-semibold">
            Dress Sales Dashboard 👗
          </h2>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </nav>

        {/* 🔹 Content */}
        <main className="p-4 md:p-8 space-y-8">

          {/* 🔹 Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Revenue", value: "₹1,25,000" },
              { title: "Orders", value: "320" },
              { title: "Customers", value: "210" },
              { title: "Products", value: "85" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-gray-800 p-6 rounded-xl border border-gray-700"
              >
                <h3 className="text-gray-400">{item.title}</h3>
                <p className="text-2xl font-bold mt-2">{item.value}</p>
              </div>
            ))}
          </div>

          {/* 🔹 Products */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Top Dresses 👗</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: "Red Party Dress",
                  price: "₹2,499",
                  img: "https://via.placeholder.com/300x200",
                },
                {
                  name: "Casual Summer Dress",
                  price: "₹1,499",
                  img: "https://via.placeholder.com/300x200",
                },
                {
                  name: "Wedding Gown",
                  price: "₹5,999",
                  img: "https://via.placeholder.com/300x200",
                },
              ].map((dress, i) => (
                <div
                  key={i}
                  className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:scale-105 transition"
                >
                  <img
                    src={dress.img}
                    alt=""
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-4">
                    <h3 className="text-lg font-semibold">{dress.name}</h3>
                    <p className="text-pink-400">{dress.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 🔹 Orders */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Recent Orders 📦</h2>

            <div className="bg-gray-800 rounded-xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {[
                    { id: "#1001", name: "Amit", amount: "₹2,499", status: "Delivered" },
                    { id: "#1002", name: "Priya", amount: "₹1,499", status: "Pending" },
                    { id: "#1003", name: "Rahul", amount: "₹5,999", status: "Shipped" },
                  ].map((order, i) => (
                    <tr key={i} className="border-t border-gray-700">
                      <td className="p-4">{order.id}</td>
                      <td className="p-4">{order.name}</td>
                      <td className="p-4">{order.amount}</td>
                      <td className="p-4">
                        <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;