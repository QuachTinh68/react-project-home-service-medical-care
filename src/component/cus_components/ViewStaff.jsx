import React, { useState, useEffect } from "react";
import axios from "axios";
import doc1 from "../../assets/doctor_avt/d1.jpg";
import doc2 from "../../assets/doctor_avt/d2.jpg";
import doc3 from "../../assets/doctor_avt/d3.jpg";
import doc4 from "../../assets/doctor_avt/d4.jpg";
import doc5 from "../../assets/doctor_avt/d5.jpg";
import doc6 from "../../assets/doctor_avt/d6.jpg";
import doc7 from "../../assets/doctor_avt/d7.jpg";
import "../../css/Landingpage.css";

export default function StaffList() {
    const [staffs, setStaffs] = useState([]);
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("");
    // Danh sách avatar local
    const avatars = [doc1, doc2, doc3, doc4, doc5, doc6, doc7];


    useEffect(() => {
        axios.get("http://localhost:3001/users")
            .then((res) => {
                const medicalStaff = res.data.filter(
                    (u) => u.role === "medicalstaff"
                );
                setStaffs(medicalStaff);
            })
            .catch((err) => console.error(err));
    }, []);


    // State tìm kiếm
    const [searchTerm, setSearchTerm] = useState("");

    // Lọc dữ liệu theo tìm kiếm
    const filteredStaff = staffs.filter((staff) => {
        const lowerSearch = searchTerm.toLowerCase();
        return staff.name.toLowerCase().includes(lowerSearch);
    });

    //set page và số data phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Tính tổng số trang
    const totalPages = Math.ceil(filteredStaff.length / itemsPerPage);

    // Cắt dữ liệu theo trang
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredStaff.slice(
        indexOfFirstItem,
        indexOfLastItem
    );
    const goToPage = (pageNumber) => {
        setCurrentPage(pageNumber);
    };
    return (
        <main className="staff-container">
            <div className="section-header">
                <h2>Danh sách nhân viên y tế:</h2>
                {/* Thanh tìm kiếm */}
            </div>

            <div className="filter-group">
                <input
                    id="searchUserInput"
                    type="text"
                    placeholder="Tìm kiếm bác sĩ..."
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setCurrentPage(1);
                    }}
                />
                {/* <select
                    className="filter-specialty"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                >
                    <option value="">Chuyên môn</option>
                    <option value="Bác sĩ">Bác sĩ</option>
                    <option value="Y tá">Y tá</option>
                    <option value="Kỹ thuật viên">Kỹ thuật viên</option>
                </select> */}
            </div>

            {/* Grid hiển thị staff */}
            <div className="staff-section">
                <div className="staff-list">
                    {filteredStaff.map((staff, index) => (
                        <div className="staff-card" key={staff.id}>
                            <img className="imgStaff"
                                src={avatars[index % avatars.length]}
                                alt="Staff Avatar"
                                style={{ width: "150px", height: "150px", objectFit: "cover" }}
                            />
                            <div className="staff-info">
                                <h4>{staff.name}</h4>
                                <p>Chuyên môn: {staff.specialty || "Chưa cập nhật"}</p>
                                <p className="rating">
                                    Đánh giá: {staff.rating || "Chưa có"}/5 ⭐
                                </p>
                                <button className="btn btnBook">Đặt Ngay</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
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
        </main>
    );
}
