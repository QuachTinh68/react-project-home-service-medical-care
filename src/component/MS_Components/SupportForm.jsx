import React, { useState, useEffect } from "react";
import axios from "axios";

function SupportForm({ request, isViewOnly, onClose, onSuccess }) {
    const user = JSON.parse(localStorage.getItem("user"));
    const isCustomer = user?.role === "customer";

    const [noiDung, setNoiDung] = useState(request?.noiDung || "");
    const [phanHoi, setPhanHoi] = useState(request?.phanHoi || "");
    const [staffList, setStaffList] = useState([]);
    const [selectedStaffId, setSelectedStaffId] = useState(request?.staffId || "");

    useEffect(() => {
        if (isCustomer) {
            axios.get("http://localhost:3001/users")
                .then(res => {
                    const staffs = res.data.filter(u => u.role === "medicalstaff");
                    setStaffList(staffs);
                    if (staffs.length > 0 && !selectedStaffId) {
                        setSelectedStaffId(staffs[0].id); // chọn mặc định
                    }
                });
        }
    }, []);

    const generateUniqueSupportId = async () => {
        const res = await axios.get("http://localhost:3001/supportRequests");
        const existing = res.data;

        const maxIndex = existing.reduce((max, item) => {
            const match = item.id?.match(/^SP(\d+)$/);
            const number = match ? parseInt(match[1]) : 0;
            return number > max ? number : max;
        }, 0);

        const newIndex = (maxIndex + 1).toString().padStart(2, "0");
        return `SP${newIndex}`;
    };

    const handleSubmit = async () => {
        if (isCustomer) {
            const newId = await generateUniqueSupportId();
            const newRequest = {
                id: newId,
                customerId: user.id,
                staffId: selectedStaffId,
                noiDung,
                trangThai: "pending",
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
                    <>
                        <textarea
                            placeholder="Nhập nội dung yêu cầu..."
                            value={noiDung}
                            onChange={(e) => setNoiDung(e.target.value)}
                            disabled={isViewOnly}
                        />
                        <div className="input-wrapper">
                            <label>Chọn nhân viên y tế:</label>
                            <select value={selectedStaffId} onChange={(e) => setSelectedStaffId(e.target.value)}>
                                {staffList.map((s) => (
                                    <option key={s.id} value={s.id}>
                                        {s.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </>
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
