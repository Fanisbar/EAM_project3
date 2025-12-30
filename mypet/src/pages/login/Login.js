import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const normalizedEmail = email.trim().toLowerCase();
      const inputPassword = password;

      const res = await fetch("http://localhost:5000/users");
      const users = await res.json();

      const user = users.find(
        (u) => u.email === normalizedEmail
      );

      if (!user) {
        alert("Λάθος email ή κωδικός");
        return;
      }

      if (String(user.password) !== inputPassword) {
        alert("Λάθος email ή κωδικός");
        return;
      }
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("userId", user.id);
      localStorage.setItem("userRole", user.role);

      navigate(user.role === "vet" ? "/vet" : "/owner");

    } catch (err) {
      console.error(err);
      alert("Σφάλμα σύνδεσης");
    }
  };



  return (
    <div className="login-page">
      {/* Breadcrumb + back */}
      <div className="login-top">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Επιστροφή
        </button>

        <div className="breadcrumb">
          <Link to="/">Αρχική</Link>
          <span>›</span>
          <span className="current">Είσοδος</span>
        </div>
      </div>

      {/* Login box */}
      <div className="login-box">
        <h2>Είσοδος</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Κωδικός
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button type="submit" className="primary-btn">
            Συνδεθείτε
          </button>
        </form>

        <div className="register-cta">
          <p>Δεν έχετε λογαριασμό;</p>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => navigate("/register")}
          >
            Δημιουργία Λογαριασμού
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
