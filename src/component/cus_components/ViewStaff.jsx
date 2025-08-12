import React, { useState, useEffect } from "react";
import axios from "axios";

export default function StaffList() {
    const [staffs, setStaffs] = useState([]);
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("");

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


    const filteredStaff = staffs.filter(
        (s) =>
            s.name.toLowerCase().includes(search.toLowerCase()) &&
            (specialty ? s.specialty === specialty : true)
    );

    return (
        <main className="staff-container">
            {/* Thanh tìm kiếm */}
            <div className="staff-search">
                <input
                    type="text"
                    placeholder="Tìm kiếm..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn-search">
                    <i className="fas fa-search"></i>
                </button>
                <select
                    className="filter-specialty"
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                >
                    <option value="">Chuyên môn</option>
                    <option value="Bác sĩ">Bác sĩ</option>
                    <option value="Y tá">Y tá</option>
                    <option value="Kỹ thuật viên">Kỹ thuật viên</option>
                </select>
            </div>

            {/* Grid hiển thị staff */}
            <div className="staff-grid">
                {filteredStaff.map((staff) => (
                    <div className="staff-card" key={staff.id}>
                        <div
                            className="staff-image"
                            style={{
                                backgroundImage: `url(${staff.avatar || "/default-avatar.png"})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                        ></div>
                        <div className="staff-info">
                            <h4>{staff.name}</h4>
                            <p>Chuyên môn: {staff.specialty || "Chưa cập nhật"}</p>
                            <p className="rating">
                                Đánh giá: {staff.rating || "Chưa có"}/5 ⭐
                            </p>
                            <button className="btn-book">Đặt Ngay</button>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
