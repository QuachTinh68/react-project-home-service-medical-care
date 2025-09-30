import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import BookingForm from "./BookingForm";
import "../../css/doctor-selection.css";
import doc1 from "../../assets/doctor_avt/d1.jpg";
import doc2 from "../../assets/doctor_avt/d2.jpg";
import doc3 from "../../assets/doctor_avt/d3.jpg";
import doc4 from "../../assets/doctor_avt/d4.jpg";
const DOCTOR_AVATARS = [doc1, doc2, doc3, doc4];
const DoctorSelection = () => {
    const { categoryId } = useParams();
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [category, setCategory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [availableTimes, setAvailableTimes] = useState([]);
    const [showBookingForm, setShowBookingForm] = useState(false);
    const [locationFilter, setLocationFilter] = useState("all");
    const [dateFilter, setDateFilter] = useState("");

    // Generate available time slots
    const generateTimeSlots = () => {
        const slots = [];
        const startHour = 7;
        const endHour = 18;

        for (let hour = startHour; hour < endHour; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                const endTime = minute === 30 ? `${(hour + 1).toString().padStart(2, '0')}:00` : `${hour.toString().padStart(2, '0')}:30`;
                slots.push({
                    start: timeString,
                    end: endTime,
                    display: `${timeString} - ${endTime}`
                });
            }
        }
        return slots;
    };

    // Get next 7 days for date selection
    const getAvailableDates = () => {
        const dates = [];
        const today = new Date();

        for (let i = 1; i <= 7; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            dates.push({
                value: date.toISOString().split('T')[0],
                display: date.toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'numeric'
                })
            });
        }
        return dates;
    };

    // Get locations from doctors
    const getLocations = () => {
        const locations = [...new Set(doctors.map(doctor => doctor.address?.split(', ').pop() || 'Hà Nội'))];
        return locations;
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [doctorsRes, categoriesRes] = await Promise.all([
                    axios.get("http://localhost:3001/users"),
                    axios.get("http://localhost:3001/servicesCategory")
                ]);

                // Filter medical staff (doctors)
                const medicalStaff = doctorsRes.data.filter(user =>
                    user.role === "medicalstaff" && user.status === "active"
                );

                // Get category info
                const categoryInfo = categoriesRes.data.find(cat => cat.id === categoryId);

                setDoctors(medicalStaff);
                setCategory(categoryInfo);
                setAvailableTimes(generateTimeSlots());
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (categoryId) {
            fetchData();
        }
    }, [categoryId]);

    // Filter doctors based on location and date
    const filteredDoctors = doctors.filter(doctor => {
        const locationMatch = locationFilter === "all" ||
            (doctor.address && doctor.address.includes(locationFilter));
        return locationMatch;
    });

    const handleDoctorSelect = (doctor) => {
        setSelectedDoctor(doctor);
        setSelectedTime("");
    };

    const handleBooking = () => {
        if (!selectedDoctor || !selectedDate || !selectedTime) {
            alert("Vui lòng chọn bác sĩ, ngày và giờ khám");
            return;
        }
        setShowBookingForm(true);
    };

    const handleCloseBookingForm = () => {
        setShowBookingForm(false);
        setSelectedDoctor(null);
    };

    if (loading) {
        return (
            <div className="doctor-selection-loading">
                <div className="loading-spinner"></div>
                <p>Đang tải danh sách bác sĩ...</p>
            </div>
        );
    }

    return (
        <div className="doctor-selection-container">
            {/* Breadcrumb */}
            <div className="breadcrumb">
                <span onClick={() => navigate("/")} className="breadcrumb-item">Trang chủ</span>
                <span className="breadcrumb-separator">/</span>
                <span onClick={() => navigate("/ServicesFull")} className="breadcrumb-item">Dịch vụ</span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">{category?.name || "Chọn bác sĩ"}</span>
            </div>

            {/* Page Header */}
            <div className="page-header">
                <h1>{category?.name || "Chọn bác sĩ"}</h1>
                <p className="page-description">
                    Danh sách các bác sĩ uy tín đầu ngành {category?.name} tại Việt Nam
                </p>
            </div>

            {/* Filters */}
            <div className="filters-section">
                <div className="filter-group">
                    <label>Khu vực:</label>
                    <select
                        value={locationFilter}
                        onChange={(e) => setLocationFilter(e.target.value)}
                        className="filter-select"
                    >
                        <option value="all">Toàn quốc</option>
                        {getLocations().map((location, index) => (
                            <option key={index} value={location}>{location}</option>
                        ))}
                    </select>
                </div>
                <div className="filter-group">
                    <label>Chọn ngày:</label>
                    <select
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className="filter-select"
                    >
                        <option value="">Chọn ngày</option>
                        {getAvailableDates().map((date, index) => (
                            <option key={index} value={date.value}>
                                {date.display}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Main Content */}
            <div className="doctor-selection-content">
                {/* Doctors List */}
                <div className="doctors-list">
                    {filteredDoctors.map((doctor, index) => (
                        <div
                            key={doctor.id}
                            className={`doctor-card ${selectedDoctor?.id === doctor.id ? 'selected' : ''}`}
                            onClick={() => handleDoctorSelect(doctor)}
                        >
                            <div className="doctor-image">
                                <div className="doctor-image">
                                    <img
                                        // Đường dẫn từ thư mục gốc public
                                        src={DOCTOR_AVATARS[index % DOCTOR_AVATARS.length]}
                                        alt={doctor.name}
                                        onError={(e) => {
                                            // Đường dẫn dự phòng cũng phải bắt đầu từ gốc public
                                            e.target.src = 'useful_img/d.jpg';
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="doctor-info">
                                <div className="doctor-favorite">
                                    <i className="fa-regular fa-heart"></i>
                                    <span>Yêu thích</span>
                                </div>
                                <h3 className="doctor-name">{doctor.name}</h3>
                                <div className="doctor-details">
                                    <p className="doctor-experience">
                                        Bác sĩ có nhiều năm kinh nghiệm trong khám và điều trị {category?.name}
                                    </p>
                                    <p className="doctor-position">
                                        Chuyên khoa {category?.name} - Bệnh viện Kite Medical
                                    </p>
                                    <p className="doctor-age-range">
                                        Bác sĩ nhận khám từ 15 tuổi trở lên
                                    </p>
                                </div>
                                <div className="doctor-location">
                                    <i className="fa-solid fa-map-marker-alt"></i>
                                    <span>{doctor.address || "Hà Nội"}</span>
                                </div>
                                <button className="btn btn-view-more">
                                    Xem thêm
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Booking Panel */}
                {selectedDoctor && (
                    <div className="booking-panel">

                        <div className="date-time-selection">

                            <div className="time-schedule">
                                <h4>LỊCH KHÁM</h4>
                                <div className="time-slots">
                                    {availableTimes.map((timeSlot, index) => (
                                        <button
                                            key={index}
                                            className={`time-slot ${selectedTime === timeSlot.start ? 'selected' : ''}`}
                                            onClick={() => setSelectedTime(timeSlot.start)}
                                            disabled={!selectedDate}
                                        >
                                            {timeSlot.display}
                                        </button>
                                    ))}
                                </div>
                                <div className="booking-cta">
                                    <p>
                                        <i className="fa-solid fa-hand-pointer"></i>
                                        Chọn <strong>và đặt</strong> (Phí đặt lịch 0đ)
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="clinic-info">
                            <h4>ĐỊA CHỈ KHÁM</h4>
                            <div className="clinic-details">
                                <p><strong>Phòng khám Kite Medical</strong></p>
                                <p>{selectedDoctor.address || "123 Đường ABC, Phường 1, Quận 1, TP.HCM"}</p>
                            </div>
                        </div>

                        <div className="price-info">
                            <h4>GIÁ KHÁM</h4>
                            <div className="price-details">
                                <span className="price-amount">300.000₫</span>
                                <button className="btn btn-details">Xem chi tiết</button>
                            </div>
                        </div>

                        <div className="insurance-info">
                            <h4>LOẠI BẢO HIỂM ÁP DỤNG</h4>
                            <button className="btn btn-details">Xem chi tiết</button>
                        </div>

                        <button
                            className="btn btn-book-now"
                            onClick={handleBooking}
                            disabled={!selectedDate || !selectedTime}
                        >
                            <i className="fa-solid fa-calendar-check"></i>
                            Đặt lịch ngay
                        </button>
                    </div>
                )}
            </div>

            {/* Category Information */}
            <div className="category-info">
                <h2>Bệnh {category?.name}</h2>
                <div className="diseases-list">
                    <div className="disease-category">
                        <h3>Các bệnh thường gặp:</h3>
                        <ul>
                            <li>Khám tổng quát và tư vấn sức khỏe</li>
                            <li>Chẩn đoán và điều trị các bệnh lý</li>
                            <li>Theo dõi và quản lý bệnh mãn tính</li>
                            <li>Tư vấn dinh dưỡng và lối sống</li>
                            <li>Khám sức khỏe định kỳ</li>
                            <li>Xử lý các tình trạng cấp tính</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Booking Form Modal */}
            {showBookingForm && (
                <BookingForm
                    service={{
                        id: `DOC_${selectedDoctor.id}`,
                        name: `Khám với ${selectedDoctor.name}`,
                        price: 300000,
                        description: `Khám và tư vấn với ${selectedDoctor.name} - Chuyên khoa ${category?.name}`
                    }}
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onClose={handleCloseBookingForm}
                />
            )}
        </div>
    );
};

export default DoctorSelection;
