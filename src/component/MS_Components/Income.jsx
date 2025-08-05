import React, { useEffect, useState } from "react";
import "../../css/invoices.css";
import "../../css/income.css";

import axios from "axios";
import DetailInvoice from "../AD_Components/DetailInvoice"
import { useMemo } from "react";


function Income() {
    const [users, setUsers] = useState([]);
    const [services, setServices] = useState([]);
    const [invoices, setInvoices] = useState([]);

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        Promise.all([
            axios.get("http://localhost:3001/invoices"),
            axios.get("http://localhost:3001/services"),
            axios.get("http://localhost:3001/users"),
        ])
            .then(([invoicesRes, servicesRes, usersRes]) => {
                setInvoices(invoicesRes.data);
                setServices(servicesRes.data);
                setUsers(usersRes.data);
            })
            .catch((err) => {
                console.error("Lỗi khi tải dữ liệu:", err);
            });
    }, []);

    //tạo state điều khiển
    const [mode, setMode] = useState("list"); // list | add | view | edit

    //lấy giá tự động
    const getServicePrice = (serviceId) => {
        const svc = services.find(s => s.id === serviceId);
        return svc ? svc.price : "---";
    };

    const stats = useMemo(() => {
        // Hóa đơn đã hoàn thành
        const completed = invoices.filter(inv =>
            inv.staffId === user.id && inv.status === "completed"
        );

        // Hóa đơn đang xử lý hoặc hoàn thành
        const active = invoices.filter(inv =>
            inv.staffId === user.id &&
            (inv.status === "completed" || inv.status === "pending")
        );

        let totalIncome = 0;
        let netIncome = 0;

        completed.forEach(inv => {
            const price = getServicePrice(inv.serviceId);
            totalIncome += price;
            netIncome += price * 0.85;
        });

        return {
            totalIncome,
            netIncome,
            totalServices: active.length,
            platformFee: 15,
        };
    }, [invoices, services, user.id]);

    //gán biến để filter và search
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    // Lọc dữ liệu theo tìm kiếm và bộ lọc
    const filteredInvoice = invoices.filter((inv) => {
        const lowerSearch = searchTerm.toLowerCase();

        const matchSearch =
            (inv.id?.toLowerCase().includes(lowerSearch) || false) ||
            (inv.staffId?.toLowerCase().includes(lowerSearch) || false) ||
            (inv.userId?.toLowerCase().includes(lowerSearch) || false);

        const isValidStatus = inv.status !== "cancelled" && inv.status !== "refunded";
        const matchStatus = (filterStatus === "" || inv.status === filterStatus) && isValidStatus;

        const isOwnInvoice = inv.staffId === user.id;

        return matchSearch && matchStatus && isOwnInvoice;
    });

    //set page và số data phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Tính tổng số trang
    const totalPages = Math.ceil(filteredInvoice.length / itemsPerPage);

    // Cắt dữ liệu theo trang
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredInvoice.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

    //switch name status 
    const getStatusLabel = (status) => {
        switch (status) {
            case "pending": return "Đang xử lý";
            case "completed": return "Hoàn thành";
            case "refunded": return "Đã hoàn tiền";
            default: return "Đã hủy";
        }
    };

    const goToPage = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    return (
        <main className="services-container">
            {
                mode === "list" && (
                    <>
                        <h2 className="title">Doanh thu cá nhân:</h2>
                        <div className="filter-group">
                            <input
                                id="searchInvoicesInput"
                                type="text"
                                placeholder="Tìm kiếm hóa đơn..."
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
                                <option value="completed">Hoạt động</option>
                                <option value="pending">Đang xử lý</option>
                            </select>
                        </div>
                        <div className="revenue-summary">
                            <h3>Tổng Quan Doanh Thu</h3>
                            <div className="summary-cards">
                                <div className="card">
                                    <p>Tổng Doanh Thu</p>
                                    <h4>{stats.totalIncome.toLocaleString()} đ</h4>
                                </div>
                                <div className="card">
                                    <p>Tổng Số Dịch Vụ</p>
                                    <h4>{stats.totalServices}</h4>
                                </div>
                                <div className="card">
                                    <p>Phí Nền Tảng</p>
                                    <h4>{stats.platformFee}%</h4>
                                </div>
                                <div className="card">
                                    <p>Thu Nhập Ròng</p>
                                    <h4>{stats.netIncome.toLocaleString()} đ</h4>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3 className="titledetail">Doanh thu chi tiết:</h3>
                            <table className="table table-hover bg-white rounded shadow-sm">
                                <thead>
                                    <tr>
                                        <th>Mã hóa đơn</th>
                                        <th>Mã dịch vụ</th>
                                        <th>Tổng tiền</th>
                                        <th>Trạng thái</th>
                                        <th>Ngày tạo</th>
                                        <th>Thực nhận</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentItems.map((invoice, index) => (
                                        <tr key={index} className="table-row">
                                            <td>{invoice.id}</td>
                                            <td>{invoice.serviceId}</td>
                                            <td>{getServicePrice(invoice.serviceId).toLocaleString()} VND</td>
                                            <td>{getStatusLabel(invoice.status)}</td>
                                            <td>{invoice.created}</td>
                                            <td>{(getServicePrice(invoice.serviceId) * 0.85).toLocaleString()} VND</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    </>
                )}
            {mode !== "list" && (
                <DetailInvoice
                />
            )}
            {mode === "list" && (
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
            )}
        </main>
    );
}

export default Income;