import React, { useState, useEffect } from "react";
import axios from "axios";
import doc1 from "../../assets/doctor_avt/d1.jpg";
import doc2 from "../../assets/doctor_avt/d2.jpg";
import doc3 from "../../assets/doctor_avt/d3.jpg";
import doc4 from "../../assets/doctor_avt/d4.jpg";
import "../../css/Landingpage.css";
import { Link } from "react-router-dom";

export default function StaffLanding() {
    const [staffs, setStaffs] = useState([]);
    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("");
    // Danh sách avatar local
    const avatars = [doc1, doc2, doc3, doc4];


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
    return (
        <section className="services-section">
            <div className="section-header">
                <h2>Bác sĩ nổi bật:</h2>
                <Link to="/ViewStaff" className="viewMore">Xem toàn bộ <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
            <div className="staff-section">
                <div className="staff-list">
                    {filteredStaff.slice(0, 4).map((staff, index) => (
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
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
