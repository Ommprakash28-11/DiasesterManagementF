import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [institutionName, setInstitutionName] = useState("Gandhi School of disaster Preparedness Management and Training,Bhubaneswar");
  const [username, setUsername] = useState("");

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 text-white p-4 flex justify-between">
          <h1 className="text-xl font-bold">Disaster Management</h1>
          <div className="space-x-4">
            {isLoggedIn ? (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/training">Training</Link>
                <button onClick={() => setIsLoggedIn(false)}>Logout</button>
              </>
            ) : null}
          </div>
        </nav>

        <Routes>
          {!isLoggedIn && <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setUsername={setUsername} />} />}
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard username={username} institutionName={institutionName} /> : <Navigate to="/login" />}
          />
          <Route
            path="/training"
            element={isLoggedIn ? <Training /> : <Navigate to="/login" />}
          />
          <Route path="*" element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
}

function Login({ setIsLoggedIn, setUsername }) {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const uname = e.target.username.value;
    setUsername(uname);
    setIsLoggedIn(true);
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center h-[80vh]">
      <div className="login-bg">
        <form onSubmit={handleLogin} className="login-card bg-white p-6 rounded-xl shadow-md w-80">
          <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
          <input name="username" type="text" placeholder="Username" className="w-full border p-2 mb-3 rounded" required />
          <input type="password" placeholder="Password" className="w-full border p-2 mb-3 rounded" required />
          <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

function Training() {
  return (
    <div className="training">
      <h2>Disaster Management Training</h2>
      <div className="grid">
        <div>
          <h3>Fire Safety</h3>
          <ul>
            <li>How to use fire extinguishers</li>
            <li>Evacuation procedures</li>
            <li>Identifying fire hazards</li>
            <li>Emergency contact protocols</li>
          </ul>
        </div>
        <div>
          <h3>Flood Preparedness</h3>
          <ul>
            <li>Flood warning systems</li>
            <li>Safe shelter locations</li>
            <li>First aid for flood victims</li>
            <li>Water contamination prevention</li>
          </ul>
        </div>
        <div>
          <h3>Earthquake Response</h3>
          <ul>
            <li>Drop, Cover, and Hold On technique</li>
            <li>Building evacuation plans</li>
            <li>Post-earthquake safety checks</li>
            <li>Emergency supply kits</li>
          </ul>
        </div>
      </div>
      <div className="mt-8">
        <h3>Upcoming Workshops</h3>
        <ul>
          <li>Fire Drill Simulation – 25th Sept, 10:00 AM</li>
          <li>Flood Rescue Techniques – 28th Sept, 2:00 PM</li>
          <li>Earthquake Safety Seminar – 30th Sept, 11:00 AM</li>
        </ul>
      </div>
      <div className="mt-8">
        <h3>Resources</h3>
        <ul>
          <li>
            <a href="https://ndma.gov.in/" target="_blank" rel="noopener noreferrer">
              National Disaster Management Authority
            </a>
          </li>
          <br/>
          <li>
            <a href="https://www.ifrc.org/" target="_blank" rel="noopener noreferrer">
              International Federation of Red Cross
            </a>
          </li>
          <br/> 
          <li>
            <a href="https://www.unisdr.org/" target="_blank" rel="noopener noreferrer">
              UN Office for Disaster Risk Reduction
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

function Dashboard({ username, institutionName }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">Welcome, {username}!</h2>
      <h3 className="text-lg text-gray-700 mb-6">Institution: {institutionName}</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white shadow rounded-xl p-4">
          <h3 className="font-semibold mb-2">Emergency Contacts</h3>
          <p className="text-gray-600">School Admin, Local Fire Dept, Hospital
            <h4>HeadMaster:xxxxxxxx21</h4>
            <h4>Fire Dept:xxxxxxxx96</h4>
            <h4>Hospital:xxxxxxxx34</h4>
          </p>
        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <h3 className="font-semibold mb-2">Recent Alerts</h3>

            <div className="alert-box mt-4">
        <div className="fire-alert bg-red-100 text-red-800 p-2 rounded-md mb-2">
          <strong>Fire Alert🔥⚠️:</strong> High risk in Zone A
        </div>
        <div className="flood-alert bg-blue-100 text-blue-800 p-2 rounded-md mb-2">
          <strong>Flood Alert🌊⚠️:</strong> River level rising
        </div>
        <div className="earthquake-alert bg-yellow-100 text-yellow-800 p-2 rounded-md">
          <strong>Earthquake Alert🌍⚠️:</strong> Mild tremors detected
        </div>
      </div>

        </div>
        <div className="bg-white shadow rounded-xl p-4">
          <h3 className="font-semibold mb-2">Training Progress</h3>
          <p className="text-gray-600">2 of 5 modules completed</p>
        </div>
      </div>

      <marquee className="custom-marquee" direction="right">
        &#9679; Disaster Management Training starts next week! &nbsp;&nbsp;&nbsp;
        &#9679; New safety guidelines released! &nbsp;&nbsp;&nbsp;
        &#9679; Emergency drill scheduled for Friday!
      </marquee>
    </div>
  );
}

export default App;