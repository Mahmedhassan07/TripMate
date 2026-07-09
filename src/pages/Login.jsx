import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

function Login() {
  const [users] = useLocalStorage("users", []);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const matchedUser = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!matchedUser) {
      setError("Invalid email or password.");
      return;
    }

    login({
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
    });

    navigate("/profile");
  };

  return (
    <div className="auth-container">

      <form onSubmit={handleSubmit} className="auth-form">
        {error && <p className="auth-error">{error}</p>}

        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;