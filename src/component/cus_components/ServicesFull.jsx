import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../css/Landingpage.css";
import "../../css/booking.css";
import axios from "axios";
import BookingForm from "./BookingForm";
function ServicesFull() {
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
        "fa-solid fa-people-roof",
        "fa-solid fa-bed-pulse",
        "fa-solid fa-house-medical",
        "fa-solid fa-person-pregnant",
        "fa-solid fa-person-breastfeeding",
        "fa-solid fa-hand-holding-medical",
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
    //gán biến để filter và search
    const [searchTerm, setSearchTerm] = useState("");
    const [priceFilter, setPriceFilter] = useState(""); // "", "<200000", "200000-350000", ">350000"

    // Lọc dữ liệu theo tìm kiếm và bộ lọc
    const filteredServices = services.filter((svc) => {
        const lowerSearch = searchTerm.toLowerCase();

        const matchSearch = svc.name.toLowerCase().startsWith(lowerSearch);

        const price = Number(svc.price);
        let matchPrice = true;
        if (priceFilter === "<200000") matchPrice = price < 200000;
        else if (priceFilter === "200000-350000") matchPrice = price >= 200000 && price <= 350000;
        else if (priceFilter === ">350000") matchPrice = price > 350000;

        return matchSearch && matchPrice;
    });
    //set page và số data phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Tính tổng số trang
    const totalPages = Math.ceil(filteredServices.length / itemsPerPage);

    // Cắt dữ liệu theo trang
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredServices.slice(
        indexOfFirstItem,
        indexOfLastItem
    );


    const goToPage = (pageNumber) => {
        setCurrentPage(pageNumber);
    };
    return (
        <>
            <section className="services-section-full">
                <div className="section-header-service">
                    <h2>Tất cả dịch vụ:</h2>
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
                            value={priceFilter}
                            onChange={(e) => {
                                setPriceFilter(e.target.value);
                                setCurrentPage(1);
                            }}
                        >
                            <option value="">Tất cả giá</option>
                            <option value="<200000">Dưới 200000</option>
                            <option value="200000-350000">Từ 200000 - 350000</option>
                            <option value=">350000">Trên 350000</option>
                        </select>
                    </div>
                </div>
                <div className="services-list">
                    {currentItems.map((svc, index) => (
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
            {selectedService && (
                <BookingForm
                    service={selectedService}
                    users={users}
                    onClose={() => setSelectedService(null)}
                />
            )}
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
        </>
    );
}

export default ServicesFull;