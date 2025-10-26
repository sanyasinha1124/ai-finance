// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Login: ${email}`);
//   };

//   return (
//     <div className="container">
//       <h2 className="text-xl font-bold mb-4">Login</h2>
//       <form onSubmit={handleSubmit} className="space-y-2">
//         <input
//           type="email"
//           placeholder="Email"
//           className="w-full border p-2 rounded"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full border p-2 rounded"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button type="submit">Login</button>
//       </form>
//       <p className="mt-2">
//         Don't have an account?{" "}
//         <Link to="/register" className="text-blue-600">
//           Register
//         </Link>
//       </p>
//     </div>
//   );
// }

import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logging in with:\nEmail: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 text-gray-900">
      <div className="w-full max-w-md p-8 rounded-xl shadow-lg border bg-white border-blue-200">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          🔐 Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block font-semibold mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded border border-gray-300 bg-white text-gray-900"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 rounded border border-gray-300 bg-white text-gray-900"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Log In
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Register
          </a>
        </p>

        <div className="mt-6 flex justify-center">
          <img
            src="https://img.freepik.com/free-icon/user_318-159711.jpg"
            alt="Login illustration"
            className="w-20 h-20"
          />
        </div>
      </div>
    </div>
  );
}
