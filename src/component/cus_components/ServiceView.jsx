import React, { useEffect, useState } from "react";
import "../../css/Landingpage.css"
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import BookingForm from "./BookingForm";

function ServiceView() {
    const navigate = useNavigate();
    const [services, setServices] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedService, setSelectedService] = useState(null);
    const icons = [
        "fa-solid fa-user-doctor",
        "fa-solid fa-building",
        "fa-solid fa-wheelchair-move",
        "fa-solid fa-hand-holding-droplet",
        "fa-solid fa-syringe",
        "fa-solid fa-vials",
        "fa-solid fa-heart-circle-exclamation",
        "fa-solid fa-people-roof"
    ];

    useEffect(() => {
        Promise.all([
            axios.get("http://localhost:3001/services"),
            axios.get("http://localhost:3001/users")
        ])
            .then(([serviceRes, userRes]) => {
                const users = userRes.data;

                // lọc dịch vụ active
                const activeServices = serviceRes.data.filter(s => s.status === "active");

                // gắn thông tin creator
                const merged = activeServices.map(svc => {
                    const creator = users.find(u => u.id === svc.creator);
                    return {
                        ...svc,
                        creatorName: creator ? creator.name : "Không rõ",
                        creatorRole: creator ? creator.role : "N/A"
                    };
                });
                setServices(merged);
                setUsers(users);
            })
            .catch(err => console.error(err));
    }, []);

    const userMap = {};
    users.forEach(u => {
        userMap[u.id] = u.name;
    });
    return (
        <>
            <section className="services-section">
                <div className="section-header">
                    <h2>Dịch vụ nổi bật:</h2>
                    <Link to="/ServicesFull" className="viewMore">Xem toàn bộ <i className="fa-solid fa-arrow-right"></i></Link>
                </div>
                <div className="services-list">
                    {services.slice(0, 8).map((svc, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">
                                <i className={icons[index % icons.length]}></i>
                            </div>
                            <h3>{svc.name}</h3>
                            <p>{svc.description}</p>
                            <p>Nhân viên: {userMap[svc.creator] || "Không rõ"}</p>
                            <p>Giá thành: {svc.price.toLocaleString()} VND</p>
                            <div className="service-card-actions">
                                <button className="btn btnViewDetails"
                                    onClick={() => navigate(`/ServiceDetail/${svc.id}`)}
                                >Xem chi tiết</button>
                                <button className="btn btnSelectDoctor"
                                    onClick={() => navigate(`/DoctorSelection/${svc.categoryId}`)}
                                >Chọn bác sĩ</button>
                                <button className="btn btnBooking"
                                    onClick={() => setSelectedService(svc)}
                                >Đặt Ngay</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            {
                selectedService && (
                    <BookingForm
                        service={selectedService}
                        users={users}
                        onClose={() => setSelectedService(null)}
                    />
                )
            }
        </>
    );
}

export default ServiceView;