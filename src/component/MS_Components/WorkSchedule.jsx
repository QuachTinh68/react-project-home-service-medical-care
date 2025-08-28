import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
import axios from 'axios';
import '../../css/WorkSchedule.css';
import RejectBookingForm from './RejectBookingForm';

dayjs.extend(isoWeek);

const sessions = ['BUỔI SÁNG', 'BUỔI CHIỀU', 'BUỔI TỐI'];

const WorkSchedule = () => {
    const [selectedDate, setSelectedDate] = useState(dayjs());
    const [weekDates, setWeekDates] = useState([]);
    const [schedule, setSchedule] = useState(Array.from({ length: 3 }, () => Array.from({ length: 7 }, () => []))
    );
    const [bookings, setBookings] = useState([]);
    const [services, setServices] = useState([]);
    const [showBookings, setShowBookings] = useState(false);
    const [rejectId, setRejectId] = useState(null);
    const user = JSON.parse(localStorage.getItem("user"));
    const staffId = user?.id;

    // Tính tuần hiện tại
    useEffect(() => {
        const startOfWeek = selectedDate.startOf('isoWeek');
        const dates = Array.from({ length: 7 }, (_, i) => startOfWeek.add(i, 'day'));
        setWeekDates(dates);
    }, [selectedDate]);
    //Lưu data schedule
    useEffect(() => {
        const fetchAcceptedBookings = async () => {
            try {
                const res = await axios.get('http://localhost:3001/bookings');
                const currentWeekDates = weekDates.map(d => d.format('YYYY-MM-DD'));
                const accepted = res.data.filter(b =>
                    b.status === "accepted" &&
                    b.staffId === staffId &&
                    currentWeekDates.includes(b.date)
                );

                const newSchedule = Array.from({ length: 3 }, () => Array.from({ length: 7 }, () => []));
                accepted.forEach(b => {
                    const timeIdx = getSessionIndex(b.time);
                    const dayIdx = getDayIndex(b.date);
                    if (isValidIndex(timeIdx, dayIdx)) {
                        newSchedule[timeIdx][dayIdx].push({
                            serviceId: b.serviceId,
                            customerId: b.customerId,
                            time: b.time
                        });
                    }
                });

                setSchedule(newSchedule);
            } catch (error) {
                console.error("Lỗi khi tải accepted bookings:", error);
            }
        };

        if (weekDates.length > 0) {
            fetchAcceptedBookings();
        }
    }, [weekDates, staffId]);
    // Lấy danh sách booking từ API
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const [resBookings, resServices] = await Promise.all([
                    axios.get('http://localhost:3001/bookings'),
                    axios.get('http://localhost:3001/services')
                ]);

                const currentWeekDates = weekDates.map(d => d.format('YYYY-MM-DD'));

                const filtered = resBookings.data
                    .filter(b =>
                        b.status === "pending" &&
                        b.staffId === staffId &&
                        currentWeekDates.includes(b.date)
                    )
                    .map(b => {
                        const service = resServices.data.find(s => s.id === b.serviceId);
                        return {
                            ...b,
                            serviceName: service ? service.name : "Dịch vụ không rõ"
                        };
                    });

                setBookings(filtered);
            } catch (error) {
                console.error("Lỗi tải bookings:", error);
            }
        };

        if (weekDates.length > 0) {
            fetchBookings();
        }
    }, [weekDates, staffId]);

    // Nhận lịch
    const handleAccept = async (booking) => {
        try {
            // Cập nhật trạng thái thành 'accepted'
            await axios.patch(`http://localhost:3001/bookings/${booking.id}`, {
                status: "accepted"
            });

            // Cập nhật danh sách booking đang chờ xử lý
            setBookings(prev => prev.filter(b => b.id !== booking.id));

            // Lấy lại tất cả bookings
            const res = await axios.get('http://localhost:3001/bookings');

            // Tính toán các ngày trong tuần hiện tại
            const currentWeekDates = weekDates.map(d => d.format('YYYY-MM-DD'));

            // Lọc các booking đã accepted của nhân viên
            const accepted = res.data.filter(b =>
                b.status === "accepted" &&
                b.staffId === staffId &&
                currentWeekDates.includes(b.date)
            );

            // Reset schedule về rỗng rồi gán lại từ dữ liệu đã lọc
            const newSchedule = Array.from({ length: 3 }, () => Array.from({ length: 7 }, () => []));
            accepted.forEach(b => {
                const timeIdx = getSessionIndex(b.time);
                const dayIdx = getDayIndex(b.date);
                if (isValidIndex(timeIdx, dayIdx)) {
                    newSchedule[timeIdx][dayIdx].push({
                        serviceId: b.serviceId,
                        customerId: b.customerId,
                        time: b.time
                    });
                }
            });

            // Cập nhật lại lịch làm việc
            setSchedule(newSchedule);
        } catch (error) {
            console.error("Lỗi khi cập nhật booking:", error);
        }
    };

    // Từ chối lịch
    const handleReject = (id) => {
        setRejectId(id);
    };

    const handleRejectSubmit = async (reason) => {
        try {
            await axios.patch(`http://localhost:3001/bookings/${rejectId}`, {
                status: "rejected",
                note: reason
            });
            setBookings(prev => prev.filter(b => b.id !== rejectId));
            setRejectId(null);
        } catch (error) {
            console.error("Lỗi khi từ chối:", error);
        }
    };

    const getSessionIndex = (time) => {
        const hour = parseInt(time.split(":")[0]);
        if (hour < 12) return 0;
        if (hour < 17) return 1;
        return 2;
    };

    const getDayIndex = (dateStr) => {
        const monday = weekDates[0];
        const date = dayjs(dateStr);
        return date.diff(monday, 'day');
    };

    const isValidIndex = (i, j) => i >= 0 && i < 3 && j >= 0 && j < 7;

    return (
        <div className="container">
            <h2>Thời gian biểu làm việc:</h2>
            <div className='filterGroup'>
                <div className="mb-3">
                    <label>Chọn ngày để xem lịch tuần:</label>
                    <input
                        type="date"
                        className="form-control"
                        value={selectedDate.format('YYYY-MM-DD')}
                        onChange={(e) => setSelectedDate(dayjs(e.target.value))}
                        style={{ maxWidth: '250px' }}
                    />
                </div>

                <div className="text-right mb-3">
                    <button className="btnAdd" onClick={() => setShowBookings(true)}>
                        Danh sách lịch đặt
                    </button>
                </div>
            </div>

            <table className="table table-bordered text-center tableWork">
                <thead>
                    <tr>
                        {weekDates.map((date, idx) => (
                            <th key={idx} style={{ width: '14%' }} className='schedule-cell1'>
                                Thứ {idx + 2 <= 7 ? idx + 2 : 'CN'}<br />
                                {date.format('DD/MM/YYYY')}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {sessions.map((session, sessionIdx) => (
                        <React.Fragment key={sessionIdx}>
                            <tr>
                                <td colSpan={7} className="session-header">{session}</td>
                            </tr>
                            <tr>
                                {weekDates.map((_, dayIdx) => (
                                    <td key={dayIdx} style={{ height: '250px' }} className="schedule-cell">
                                        {schedule[sessionIdx][dayIdx].map((task, i) => (
                                            <div key={i} className="task-info">
                                                <div>Dịch vụ: {task.serviceId}</div>
                                                <div>Khách: {task.customerId}</div>
                                                <div>Thời gian: {task.time}</div>
                                            </div>
                                        ))}
                                    </td>
                                ))}
                            </tr>
                        </React.Fragment>
                    ))}
                </tbody>
            </table>

            {/* Booking List Popup */}
            {showBookings && (
                <div className="overlay">
                    <div className="booking-popup">
                        <h4>Danh sách lịch đặt</h4>
                        <ul>
                            {bookings.map(booking => (
                                <li key={booking.id} className="booking-item">
                                    <strong>{booking.date} - {booking.time}:</strong> {booking.serviceName}
                                    <div className="booking-actions">
                                        <button className="btn btnView" onClick={() => handleAccept(booking)}>Nhận</button>
                                        <button className="btn btn-delete" onClick={() => handleReject(booking.id)}>Từ chối</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <button className="btn btnClosing" onClick={() => setShowBookings(false)}>Đóng</button>
                    </div>
                </div>
            )}

            {/* Reject Form Popup */}
            {rejectId && (
                <div className="overlay">
                    <div className="booking-popup">
                        <h4>Lý do từ chối</h4>
                        <RejectBookingForm onSubmit={handleRejectSubmit} onCancel={() => setRejectId(null)} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkSchedule;
