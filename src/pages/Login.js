import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      console.log(username, password);

      // ✅ WAIT for response
      const res = await login({
        email: username,
        password: password,
      });

      console.log(res.data);

      // ⚠️ Devise usually does NOT return token by default
      // If you're not using JWT, just treat login as success
      localStorage.setItem("user", JSON.stringify(res.data));

      onLogin();
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div className="card p-4 shadow" style={{ width: "300px" }}>
        <h3 className="text-center">Login</h3>

        <input
          className="form-control mb-2"
          placeholder="Email"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary w-100" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;


// import { useState } from "react";
// import { login } from "../services/authService";

// function Login() {
//   const [form, setForm] = useState({user: { email: "", password: "" }});

//   const handleLogin = () => {
//     login(form)
//       .then((res) => {
//         localStorage.setItem("token", res.data.token);
//         console.log(res)

//       })
//       .catch((err) => console.log(err));
//   };

//   return (
//     <div>
//       <input
//         placeholder="Email"
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />
//       <input
//         type="password"
//         placeholder="Password"
//         onChange={(e) => setForm({ ...form, password: e.target.value })}
//       />
//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// }

// export default Login;