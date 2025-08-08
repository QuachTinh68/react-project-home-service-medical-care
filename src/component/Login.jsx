import React, { useState } from "react";
import axios from "axios";
import logo from '../assets/Logo_brand.png';
import "../css/Login.css";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.get("http://localhost:3001/users");
            const user = res.data.find(
                (u) => u.username === username && u.password === password && u.status === "active"
            );

            if (user) {
                localStorage.setItem("user", JSON.stringify(user));
                // Chuyển hướng đến route mặc định theo role
                if (user.role === "admin") window.location.href = "/Account";
                else if (user.role === "medicalstaff") window.location.href = "/WorkSchedule";
                else if (user.role === "customer") window.location.href = "/LandingPage";
            } else {
                setError("Thông tin đăng nhập không chính xác hoặc tài khoản đã bị khóa.");
            }
        } catch (err) {
            console.error("Lỗi đăng nhập:", err);
            setError("Lỗi hệ thống.");
        }
    };

    return (
        <div className="login-container">
            <div className="logoLogin">
                <img src={logo} alt="Logo" />
            </div>
            <h2>Home-Based Health & Medical Services</h2>
            <div className="login-box">
                <h3>Đăng Nhập</h3>
                <form onSubmit={handleLogin}>
                    <label htmlFor="id">Tên Đăng Nhập:</label>
                    <input
                        type="text"
                        id="username"
                        placeholder="Tên đăng nhập ..."
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <label htmlFor="password">Mật Khẩu:</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Mật khẩu ..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <div className="login-options">
                        <Link to="/Register">Chưa có tài khoản?</Link>
                        <Link to="/ForgotPassword">Quên mật khẩu?</Link>
                    </div>
                    <button type="submit">Đăng Nhập</button>
                </form>
                {error && <p className="error">{error}</p>}
            </div>
            <div className="footer">© 2025 KITE TEAM</div>
        </div>
    );
}

export default Login;
