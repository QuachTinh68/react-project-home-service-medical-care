import React, { useEffect, useState } from "react";
import axios from "axios";
import "../../css/support.css";
import SupportForm from "./SupportForm";
function SupportRequest() {
    const [requests, setRequests] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [isViewOnly, setIsViewOnly] = useState(false);

    const user = JSON.parse(localStorage.getItem("user"));
    const isCustomer = user?.role === "customer";
    const isMedicalStaff = user?.role === "medicalstaff";

    useEffect(() => {
        Promise.all([
            axios.get("http://localhost:3001/supportRequests"),
            axios.get("http://localhost:3001/users"),
        ])
            .then(([reqRes, userRes]) => {
                setRequests(reqRes.data);
                setUsers(userRes.data);
            })
            .catch((err) => console.error("Lỗi tải dữ liệu:", err));
    }, []);

    // Xử lý gửi yêu cầu mới (chỉ Customer)
    const handleCreateRequest = () => {
        setSelectedRequest(null);
        setShowForm(true);
        setIsViewOnly(false);
    };

    // Xử lý phản hồi
    const handleReply = (request) => {
        setSelectedRequest(request);
        setShowForm(true);
        setIsViewOnly(false);
    };

    // Xem chi tiết (mọi vai trò)
    const handleView = (request) => {
        setSelectedRequest(request);
        setShowForm(true);
        setIsViewOnly(true);
    };
    //switch name status 
    const getStatusLabel = (trangThai) => {
        switch (trangThai) {
            case "pending": return "Đang xử lý";
            case "completed": return "Hoàn thành";
            default: return "Đã gửi";
        }
    };
    const getUserInfo = (id) => users.find(u => u.id === id) || {};

    // Lọc yêu cầu phù hợp với người dùng
    const filteredRequests = requests.filter(req => {
        if (isCustomer) return req.customerId === user.id;
        if (isMedicalStaff) return true;
        return false;
    });

    return (
        <main className="support-container">
            <h2 className="title">Danh sách yêu cầu hỗ trợ</h2>

            {isCustomer && (
                <button className="btn btn-add" onClick={handleCreateRequest}>
                    Gửi yêu cầu mới
                </button>
            )}

            <table className="table table-hover bg-white rounded shadow-sm">
                <thead>
                    <tr>
                        <th className="status">Mã yêu cầu</th>
                        <th>Mã KH</th>
                        <th>Tên KH</th>
                        <th>Nội dung</th>
                        <th>Trạng thái</th>
                        <th className="status">Ngày gửi</th>
                        <th>Phản hồi</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredRequests.map((req, idx) => {
                        const customer = getUserInfo(req.customerId);
                        return (
                            <tr key={idx}>
                                <td>{req.id}</td>
                                <td>{req.customerId}</td>
                                <td>{customer.name || "---"}</td>
                                <td>{req.noiDung}</td>
                                <td className="status">{getStatusLabel(req.trangThai)}</td>
                                <td className="status">{req.ngayGui}</td>
                                <td>{req.phanHoi || "---"}</td>
                                <td className="managerBtn">
                                    <button className="btn btn-view" onClick={() => handleView(req)}>Xem</button>
                                    {isMedicalStaff && req.trangThai === "pending" && !req.phanHoi && (
                                        <button className="btn btn-reply" onClick={() => handleReply(req)}>Phản hồi</button>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            {showForm && (
                <SupportForm
                    request={selectedRequest}
                    isViewOnly={isViewOnly}
                    onClose={() => setShowForm(false)}
                    onSuccess={(updatedData) => {
                        setRequests(updatedData);
                        setShowForm(false);
                    }}
                />
            )}
        </main>
    );
}

export default SupportRequest;
