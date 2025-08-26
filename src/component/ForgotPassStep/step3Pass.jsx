import { useState } from "react";
import { Link } from "react-router-dom";

function Step3_ResetPasswordForm({ handleSubmit, error }) {
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();
        if (newPassword.length < 6) {
            alert("Mật khẩu phải từ 6 ký tự");
            return;
        }
        if (newPassword !== confirmPassword) {
            alert("Mật khẩu xác nhận không khớp");
            return;
        }
        handleSubmit(newPassword);
    };

    return (
        <form onSubmit={onSubmit}>
            <h2>Đặt lại mật khẩu</h2>
            <label>Mật khẩu mới:</label>
            <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
            />
            <label>Xác nhận mật khẩu:</label>
            <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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

export default Step3_ResetPasswordForm;
