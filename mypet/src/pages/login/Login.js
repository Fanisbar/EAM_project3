import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      `http://localhost:3001/users?email=${email}&password=${password}`
    );

    const data = await res.json();

    if (data.length === 1) {
      // successful login
      const user = data[0];
      localStorage.setItem("user", JSON.stringify(user));
      if (user.role === "vet") {
        navigate("/vet-home");
      }
      else if (user.role === "owner"){
        navigate("/owner-home");
      }
      else {
        // fallback
        navigate("/");
      }
    }
    else {
      alert("Λάθος email ή κωδικός");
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
