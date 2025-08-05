import React, { useState } from "react";
import axios from "axios";

function SupportForm({ request, isViewOnly, onClose, onSuccess }) {
    const user = JSON.parse(localStorage.getItem("user"));
    const isCustomer = user?.role === "customer";

    const [noiDung, setNoiDung] = useState(request?.noiDung || "");
    const [phanHoi, setPhanHoi] = useState(request?.phanHoi || "");

    const handleSubmit = async () => {
        if (isCustomer) {
            const newRequest = {
                customerId: user.id,
                noiDung,
                trangThai: "đang xử lí",
                ngayGui: new Date().toISOString().slice(0, 10),
                phanHoi: "",
            };
            await axios.post("http://localhost:3001/supportRequests", newRequest);
            alert("Gửi yêu cầu thành công!");
        } else {
            const updated = {
                ...request,
                phanHoi,
                trangThai: "đã xử lí",
            };
            await axios.put(`http://localhost:3001/supportRequests/${request.id}`, updated);
            alert("Gửi trả lời thành công!");
        }

        const updatedList = await axios.get("http://localhost:3001/supportRequests");
        onSuccess(updatedList.data);
    };

    return (
        <div className="support-form-overlay">
            <div className="support-form">
                <h3>{isViewOnly ? "Chi tiết yêu cầu" : isCustomer ? "Gửi yêu cầu" : "Phản hồi yêu cầu"}</h3>

                {isCustomer && (
                    <textarea
                        placeholder="Nhập nội dung yêu cầu..."
                        value={noiDung}
                        onChange={(e) => setNoiDung(e.target.value)}
                        disabled={isViewOnly}
                    />
                )}

                {!isCustomer && (
                    <>
                        <p><strong>Nội dung:</strong> {request.noiDung}</p>
                        <textarea
                            placeholder="Nhập phản hồi..."
                            value={phanHoi}
                            onChange={(e) => setPhanHoi(e.target.value)}
                            disabled={isViewOnly}
                        />
                    </>
                )}

                <div className="form-buttons">
                    <button className="btn btnClosing" onClick={onClose}>Đóng</button>
                    {!isViewOnly && (
                        <button className="btn btnSaving" onClick={handleSubmit}>
                            {isCustomer ? "Gửi yêu cầu" : "Gửi phản hồi"}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SupportForm;
