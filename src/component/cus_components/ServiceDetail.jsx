import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import BookingForm from "./BookingForm";
import "../../css/service-detail.css";

const ServiceDetail = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();
    const [service, setService] = useState(null);
    const [category, setCategory] = useState(null);
    const [creator, setCreator] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedService, setSelectedService] = useState(null);
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [availableTimes, setAvailableTimes] = useState([]);
    const [showBookingForm, setShowBookingForm] = useState(false);

    // Generate available time slots
    const generateTimeSlots = () => {
        const slots = [];
        const startHour = 8;
        const endHour = 17;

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

    useEffect(() => {
        const fetchServiceDetails = async () => {
            try {
                setLoading(true);
                const [serviceRes, categoryRes, userRes] = await Promise.all([
                    axios.get(`http://localhost:3001/services/${serviceId}`),
                    axios.get("http://localhost:3001/servicesCategory"),
                    axios.get("http://localhost:3001/users")
                ]);

                const serviceData = serviceRes.data;
                const categories = categoryRes.data;
                const users = userRes.data;

                // Find category and creator
                const serviceCategory = categories.find(cat => cat.id === serviceData.categoryId);
                const serviceCreator = users.find(user => user.id === serviceData.creator);

                setService(serviceData);
                setCategory(serviceCategory);
                setCreator(serviceCreator);
                setAvailableTimes(generateTimeSlots());
            } catch (error) {
                console.error("Error fetching service details:", error);
            } finally {
                setLoading(false);
            }
        };

        if (serviceId) {
            fetchServiceDetails();
        }
    }, [serviceId]);

    const handleBooking = () => {
        if (!selectedDate || !selectedTime) {
            alert("Vui lòng chọn ngày và giờ khám");
            return;
        }
        setShowBookingForm(true);
    };

    const handleCloseBookingForm = () => {
        setShowBookingForm(false);
        setSelectedService(null);
    };

    if (loading) {
        return (
            <div className="service-detail-loading">
                <div className="loading-spinner"></div>
                <p>Đang tải thông tin dịch vụ...</p>
            </div>
        );
    }

    if (!service) {
        return (
            <div className="service-detail-error">
                <h2>Không tìm thấy dịch vụ</h2>
                <button onClick={() => navigate("/ServicesFull")} className="btn btn-primary">
                    Quay lại danh sách dịch vụ
                </button>
            </div>
        );
    }

    return (
        <div className="service-detail-container">
            {/* Breadcrumb */}
            <div className="breadcrumb">
                <span onClick={() => navigate("/")} className="breadcrumb-item">Trang chủ</span>
                <span className="breadcrumb-separator">/</span>
                <span onClick={() => navigate("/ServicesFull")} className="breadcrumb-item">Dịch vụ</span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-item">{category?.name}</span>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">{service.name}</span>
            </div>

            <div className="service-detail-content">
                {/* Main Content */}
                <div className="service-detail-main">
                    {/* Service Header */}
                    <div className="service-header">
                        <div className="service-image">
                            <div className="service-image-placeholder">
                                <i className="fa-solid fa-stethoscope"></i>
                                <span>DỊCH VỤ Y TẾ</span>
                            </div>
                        </div>
                        <div className="service-info">
                            <div className="service-favorite">
                                <i className="fa-regular fa-heart"></i>
                                <span>Yêu thích</span>
                            </div>
                            <h1 className="service-title">{service.name}</h1>
                            <div className="service-description">
                                <p>{service.description}</p>
                                <p><strong>Nhân viên phụ trách:</strong> {creator?.name || "Chưa xác định"}</p>
                                <p><strong>Danh mục:</strong> {category?.name || "Chưa phân loại"}</p>
                                <p><strong>Địa điểm:</strong> Thành phố Hồ Chí Minh</p>
                            </div>
                            <button className="btn btn-share">
                                <i className="fa-solid fa-share"></i>
                                Chia sẻ
                            </button>
                        </div>
                    </div>

                    {/* Booking Section */}
                    <div className="booking-section">
                        <div className="date-selector">
                            <label>Chọn ngày khám:</label>
                            <select
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="date-select"
                            >
                                <option value="">Chọn ngày</option>
                                {getAvailableDates().map((date, index) => (
                                    <option key={index} value={date.value}>
                                        {date.display}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="time-schedule">
                            <h3>LỊCH KHÁM</h3>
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

                    {/* Service Details */}
                    <div className="service-details">
                        <h2>Chi tiết dịch vụ</h2>
                        <div className="service-includes">
                            <h3>Dịch vụ bao gồm:</h3>
                            <ul>
                                <li>Khám lâm sàng tổng quát</li>
                                <li>Tư vấn sức khỏe chuyên sâu</li>
                                <li>Hướng dẫn chăm sóc tại nhà</li>
                                <li>Báo cáo kết quả khám</li>
                                <li>Hỗ trợ 24/7 sau khám</li>
                            </ul>
                        </div>

                        <div className="service-process">
                            <h3>Quy trình thực hiện:</h3>
                            <ol>
                                <li>Đặt lịch khám và thanh toán</li>
                                <li>Nhân viên y tế đến đúng giờ hẹn</li>
                                <li>Thực hiện khám và tư vấn</li>
                                <li>Gửi báo cáo kết quả</li>
                                <li>Hỗ trợ theo dõi sau khám</li>
                            </ol>
                        </div>
                    </div>

                    {/* Customer Reviews */}
                    <div className="customer-reviews">
                        <h2>Đánh giá từ khách hàng</h2>
                        <div className="reviews-list">
                            <div className="review-item">
                                <div className="review-header">
                                    <strong>Nguyễn Văn A</strong>
                                    <span className="review-date">15/01/2025</span>
                                </div>
                                <div className="review-rating">
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                </div>
                                <p className="review-text">
                                    Dịch vụ rất tốt, nhân viên y tế chuyên nghiệp và tận tình.
                                    Tôi rất hài lòng với chất lượng phục vụ.
                                </p>
                            </div>
                            <div className="review-item">
                                <div className="review-header">
                                    <strong>Trần Thị B</strong>
                                    <span className="review-date">10/01/2025</span>
                                </div>
                                <div className="review-rating">
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-regular fa-star"></i>
                                </div>
                                <p className="review-text">
                                    Khám tại nhà rất tiện lợi, không cần di chuyển.
                                    Bác sĩ khám kỹ và giải thích rõ ràng.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="service-detail-sidebar">
                    <div className="sidebar-section">
                        <h3>ĐỊA CHỈ DỊCH VỤ</h3>
                        <div className="service-location">
                            <p><strong>Phòng khám Kite Medical</strong></p>
                            <p>123 Đường ABC, Phường 1, Quận 1, TP.HCM</p>
                            <p><i className="fa-solid fa-phone"></i> 1900 1234</p>
                        </div>
                    </div>

                    <div className="sidebar-section">
                        <h3>GIÁ DỊCH VỤ</h3>
                        <div className="service-price">
                            <span className="price-amount">{service.price.toLocaleString()}₫</span>
                            <button className="btn btn-details">Xem chi tiết</button>
                        </div>
                    </div>

                    <div className="sidebar-section">
                        <h3>BẢO HIỂM ÁP DỤNG</h3>
                        <div className="insurance-info">
                            <p>Bảo hiểm y tế</p>
                            <p>Bảo hiểm tư nhân</p>
                            <button className="btn btn-details">Xem chi tiết</button>
                        </div>
                    </div>

                    <div className="sidebar-section">
                        <button
                            className="btn btn-book-now"
                            onClick={handleBooking}
                            disabled={!selectedDate || !selectedTime}
                        >
                            <i className="fa-solid fa-calendar-check"></i>
                            Đặt lịch ngay
                        </button>
                    </div>
                </div>
            </div>

            {/* Booking Form Modal */}
            {showBookingForm && (
                <BookingForm
                    service={service}
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onClose={handleCloseBookingForm}
                />
            )}
        </div>
    );
};

export default ServiceDetail;
