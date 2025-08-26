import React from "react";
import { Link } from "react-router-dom";
function Step2_OtpForm({ otp, setOtp, handleSubmit, error }) {
    return (
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
            <h2>Xác thực tài khoản</h2>
            <p>Nhập mã OTP đã được gửi tới email của bạn</p>
            <label>Nhập OTP:</label>
            <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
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

export default Step2_OtpForm;
