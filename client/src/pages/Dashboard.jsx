import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import ParticleBackground from "../components/ParticleBackground";

const Dashboard = () => {
  const { logout } = useContext(AuthContext);

  return (
    <div className="relative min-h-screen overflow-hidden text-white" style={{ backgroundColor: "#000000" }}>
      <ParticleBackground />

      <nav className="relative z-10 flex justify-between items-center px-8 py-6 bg-white/5 backdrop-blur-md border-b border-white/10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <button
          onClick={logout}
          className="px-6 py-2 bg-red-500/80 hover:bg-red-600 text-white rounded-lg transition-colors backdrop-blur-sm shadow-lg border border-red-500/50"
        >
          Logout
        </button>
      </nav>

      <main className="relative z-10 container mx-auto px-6 py-12">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <h2 className="text-3xl font-bold mb-6">Welcome back!</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            This is your secure dashboard. The particle background adds a modern touch while ensuring the content remains the focal point.
            You can add more widgets or content here.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-black/20 p-6 rounded-xl border border-white/10 hover:border-white/30 transition-colors">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Statistic {item}</h3>
                <p className="text-gray-400">Sample data card showing how content sits over the background.</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
