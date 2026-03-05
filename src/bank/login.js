import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  
  useEffect(() => {
    const status = localStorage.getItem("loggedIn");
    if (status === "true") {
      setIsLoggedIn(true);
      navigate("/");
    }
  }, []);

  function handleLogin(e) {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Enter valid email ❌");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters ❌");
      return;
    }

    localStorage.setItem("loggedIn", "true");
    setIsLoggedIn(true);

    alert("Login Successful ✅");
    navigate("/");
  }

  return (
    <div className="page-center">
      <form onSubmit={handleLogin} className="login-card">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;