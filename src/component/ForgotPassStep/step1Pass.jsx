import React from "react";
import { Link } from "react-router-dom";

function Step1_EmailForm({ username, email, setUsername, setEmail, handleSubmit, error }) {
    return (
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <h2>Quên mật khẩu</h2>
            <p>Vui lòng nhập các thông tin sau để lấy lại mật khẩu</p>
            <label>Tên đăng nhập:</label>
            <input
                type="text"
                value={username}
                placeholder="example: user01"
                onChange={(e) => setUsername(e.target.value)}
                required
            />
            <label>Email đã đăng ký:</label>
            <input
                type="email"
                value={email}
                placeholder="abc@gmail.com ..."
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <div className="login">
                <Link to="/Login">Đã có tài khoản?</Link>
            </div>
            <button type="submit">Xác nhận</button>
            {error && <p className="error">{error}</p>}
        </form>
    );
}

export default Step1_EmailForm;
