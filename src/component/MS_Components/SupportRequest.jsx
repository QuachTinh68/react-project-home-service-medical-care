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


    //gán biến để filter và search
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    // Lọc dữ liệu theo tìm kiếm và bộ lọc
    // Gộp filter chung
    const filteredRequests = requests.filter((req) => {
        // Lọc theo role
        if (isCustomer && req.customerId !== user.id) return false;
        if (isMedicalStaff && req.staffId !== user.id) return false;

        // Lọc theo tìm kiếm
        const lowerSearch = searchTerm.toLowerCase();
        const matchSearch =
            req.id?.toLowerCase().includes(lowerSearch) ||
            req.noiDung?.toLowerCase().includes(lowerSearch);

        // Lọc theo trạng thái
        const matchStatus = filterStatus === "" || req.trangThai === filterStatus;

        return matchSearch && matchStatus;
    });
    //set page và số data phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Tính tổng số trang
    const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);

    // Cắt dữ liệu theo trang
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredRequests.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

    const goToPage = (pageNumber) => {
        setCurrentPage(pageNumber);
    };
    return (
        <main className="support-container">
            <h2 className="title">Danh sách yêu cầu hỗ trợ:</h2>
            {isMedicalStaff && (
                <div className="filter-group">
                    <input
                        id="searchServicesInput"
                        type="text"
                        placeholder="Tìm kiếm dịch vụ..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                    <select
                        id="filterSelectStatus"
                        value={filterStatus}
                        onChange={(e) => {
                            setFilterStatus(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="">Tất cả trạng thái</option>
                        <option value="pending">Đang xử lý</option>
                        <option value="completed">Hoàn thành</option>
                    </select>
                </div>
            )}
            {isCustomer && (
                <button className="btnReq" onClick={handleCreateRequest}>
                    Gửi yêu cầu mới
                </button>
            )
            }

            <table className="table table-hover bg-white rounded shadow-sm">
                <thead>
                    <tr>
                        <th className="status">Mã yêu cầu</th>
                        <th>Mã KH</th>
                        <th>Tên KH</th>
                        {user.role === "customer" && (<th>Mã nhân viên</th>)}
                        <th>Nội dung</th>
                        <th>Trạng thái</th>
                        <th className="status">Ngày gửi</th>
                        <th>Phản hồi</th>
                        <th>Thao tác</th>
                    </tr>
                </thead>
                <tbody>
                    {currentItems.map((req, idx) => {
                        const customer = getUserInfo(req.customerId);
                        return (
                            <tr key={idx}>
                                <td>{req.id}</td>
                                <td>{req.customerId}</td>
                                <td>{customer.name || "---"}</td>
                                {user.role === "customer" && (<td>{req.staffId}</td>)}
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
            <div className="pagination">
                <button
                    className="page-btn"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    Trang trước
                </button>
                {[...Array(totalPages)].map((_, index) => (
                    <button
                        key={index}
                        className={`page-btn ${currentPage === index + 1 ? "active" : ""
                            }`}
                        onClick={() => goToPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
                <button
                    className="page-btn page-btn-after"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    Trang sau
                </button>
            </div>
            {
                showForm && (
                    <SupportForm
                        request={selectedRequest}
                        isViewOnly={isViewOnly}
                        onClose={() => setShowForm(false)}
                        onSuccess={(updatedData) => {
                            setRequests(updatedData);
                            setShowForm(false);
                        }}
                    />
                )
            }
        </main >
    );
}

export default SupportRequest;
