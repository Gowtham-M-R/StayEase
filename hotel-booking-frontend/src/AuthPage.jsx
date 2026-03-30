import { useState } from "react";
import "./AuthPage.css";
import API from "./services/api.js";

function AuthPage({ onClose, onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!isLogin && !formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!isLogin) {
      if (!formData.contact.trim()) {
        newErrors.contact = "Contact number is required";
      } else if (!/^\d{10}$/.test(formData.contact)) {
        newErrors.contact = "Enter a valid 10-digit number";
      }

      if (!formData.password) {
        newErrors.password = "Password is required";
      } else if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
          formData.password
        )
      ) {
        newErrors.password =
          "Password must be 8+ chars, include uppercase, lowercase, number & special character";
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = "Please confirm your password";
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    } else {
      if (!formData.password) {
        newErrors.password = "Password is required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🔥 FORGOT PASSWORD
  const handleForgotPassword = async () => {
    if (!formData.email) {
      setErrors({ email: "Enter your email first" });
      return;
    }

    try {
      const res = await API.post(
        `/auth/forgot-password?email=${formData.email}`
      );

      const token = res.data;
      alert("Reset token: " + token);

      // 🔥 ask user for new password
      const newPassword = prompt("Enter new password");

      if (!newPassword) return;

      await API.post(
        `/auth/reset-password?token=${token}&newPassword=${newPassword}`
      );

      alert("Password updated successfully!");

    } catch (error) {
      console.error(error);
      alert("Error: User not found or token expired");
    }
  };

  // ✅ SIGNUP
  const handleSignup = async () => {
    try {
      await API.post("/auth/signup", {
        username: formData.name,
        email: formData.email,
        password: formData.password,
        mobile: formData.contact,
      });

      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
        setIsLogin(true);
        setFormData({
          name: "",
          email: "",
          contact: "",
          password: "",
          confirmPassword: "",
        });
      }, 1200);

    } catch (error) {
      console.error(error);
      setErrors({
        email:
          error.response?.data ||
          error.response?.data?.message ||
          "Signup failed",
      });
    }
  };

  // ✅ LOGIN
  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      const userData = {
        username: res.data.username,
        email: res.data.email,
      };

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("loggedInUser", JSON.stringify(userData));

      setSubmitted(true);

      setTimeout(() => {
        setSubmitted(false);
        onAuthSuccess(userData, "login");
      }, 800);

    } catch (error) {
      console.error(error);
      setErrors({ email: "Invalid email or password" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (isLogin) handleLogin();
    else handleSignup();
  };

  const switchMode = (mode) => {
    setIsLogin(mode === "login");
    setFormData({
      name: "",
      email: "",
      contact: "",
      password: "",
      confirmPassword: "",
    });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="auth-modal-overlay">
      <div className="auth-modal-wrapper">
        <button className="auth-close-btn" onClick={onClose}>×</button>

        <div className="auth-page">
          <div className="auth-card">

            <div className="auth-header">
              <div className="auth-logo">🏨</div>
              <h1>StayEase</h1>
              <p className="auth-subtitle">
                {isLogin
                  ? "Welcome back! Sign in to continue."
                  : "Create your account to get started."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                className={`auth-tab ${isLogin ? "active" : ""}`}
                onClick={() => switchMode("login")}
                type="button"
              >
                Login
              </button>
              <button
                className={`auth-tab ${!isLogin ? "active" : ""}`}
                onClick={() => switchMode("signup")}
                type="button"
              >
                Sign Up
              </button>
            </div>

            {submitted && (
              <div className="auth-success">
                {isLogin ? "Login successful!" : "Account created successfully!"}
              </div>
            )}

            <form className="auth-form" onSubmit={handleSubmit} noValidate>

              {!isLogin && (
                <div className="form-group">
                  <label>Full Name</label>
                  <input name="name" type="text" value={formData.name} onChange={handleChange}/>
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>
              )}

              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={formData.email} onChange={handleChange}/>
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              {!isLogin && (
                <div className="form-group">
                  <label>Contact</label>
                  <input name="contact" type="tel" value={formData.contact} onChange={handleChange}/>
                  {errors.contact && <span className="error-text">{errors.contact}</span>}
                </div>
              )}

              <div className="form-group">
                <label>Password</label>
                <input name="password" type="password" value={formData.password} onChange={handleChange}/>
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              {/* 🔥 FORGOT PASSWORD BUTTON */}
              {isLogin && (
                <div style={{ textAlign: "right", marginBottom: "10px" }}>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#007bff",
                      cursor: "pointer",
                      fontSize: "14px",
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {!isLogin && (
                <div className="form-group">
                  <label>Confirm Password</label>
                  <input name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange}/>
                  {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                </div>
              )}

              <button type="submit" className="auth-submit">
                {isLogin ? "Login" : "Create Account"}
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;