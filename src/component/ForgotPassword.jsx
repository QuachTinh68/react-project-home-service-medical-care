// src/pages/ForgotPassword.jsx
import React, { useState } from "react";
import Step1_EmailForm from "./ForgotPassStep/step1Pass";
import Step2_OtpForm from "./ForgotPassStep/step2Pass";
import Step3_ResetPasswordForm from "./ForgotPassStep/step3Pass";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/forgotpass.css"

function ForgotPassword() {
    const [step, setStep] = useState(1);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [foundUser, setFoundUser] = useState(null);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

    const handleCheckAccount = async () => {
        try {
            const res = await axios.get("http://localhost:3001/users");
            const user = res.data.find(
                (u) => u.username.trim().toLowerCase() === username.trim().toLowerCase() &&
                    u.email.trim().toLowerCase() === email.trim().toLowerCase()
            );

            if (!user) {
                setFoundUser(null);  // reset user
                setError("Không tìm thấy tài khoản với tên đăng nhập và email này.");
                return;
            }

            // Debug (chỉ để kiểm tra, có thể xóa sau)
            console.log("User tìm thấy:", user);

            const newOtp = generateOtp();
            //clone otp qua alert
            setGeneratedOtp(newOtp);
            setFoundUser(user);
            setStep(2);
            setError("");
            alert("OTP đã gửi đến, bấm ok để xem otp");
            alert(`Mã OTP của bạn là: ${newOtp}`);
        } catch (err) {
            console.error("Lỗi khi kiểm tra tài khoản:", err);
            setError("Lỗi hệ thống khi kiểm tra tài khoản.");
        }
    };


    const handleVerifyOtp = () => {
        if (otp === generatedOtp) {
            setStep(3);
            setError("");
        } else {
            setError("Mã OTP không chính xác.");
        }
    };

    const handleResetPassword = async (newPassword) => {
        try {
            const updatedUser = {
                ...foundUser,
                password: newPassword,
                history: [
                    ...(foundUser.history || []),
                    {
                        time: new Date().toLocaleString("vi-VN", { hour12: false }),
                        action: "Đặt lại mật khẩu",
                    },
                ],
            };
            await axios.put(`http://localhost:3001/users/${foundUser.id}`, updatedUser);
            alert("Mật khẩu đã được cập nhật!");
            navigate("/login");
        } catch (err) {
            console.error(err);
            setError("Không thể cập nhật mật khẩu.");
        }
    };

    return (
        <div className="forgot-password-container">
            <div className="forgot-password-form">
                {step === 1 && (
                    <Step1_EmailForm
                        username={username}
                        email={email}
                        setUsername={setUsername}
                        setEmail={setEmail}
                        handleSubmit={handleCheckAccount}
                        error={error}
                    />
                )}
                {step === 2 && (
                    <Step2_OtpForm
                        otp={otp}
                        setOtp={setOtp}
                        handleSubmit={handleVerifyOtp}
                        error={error}
                    />
                )}
                {step === 3 && (
                    <Step3_ResetPasswordForm
                        handleSubmit={handleResetPassword}
                        error={error}
                    />
                )}
            </div>
        </div>
    );
}

export default ForgotPassword;
