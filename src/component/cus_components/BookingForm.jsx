import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

const BookingForm = ({ service, users, onClose }) => {
    const user = JSON.parse(localStorage.getItem("user"));

    // Tạo ID tự động
    const generateInvoiceId = async () => {
        const res = await axios.get("http://localhost:3001/invoices");
        const invoices = res.data;
        let index = 1;
        let newId = "";
        do {
            newId = `HD${index.toString().padStart(2, "0")}`;
            index++;
        } while (invoices.some(inv => inv.id === newId));
        return newId;
    };
    // Tạo ID tự động cho booking
    const generateBookingId = async () => {
        const res = await axios.get("http://localhost:3001/bookings");
        const bookings = res.data;
        let index = 1;
        let newId = "";
        do {
            newId = `BOOK${index.toString().padStart(2, "0")}`;
            index++;
        } while (bookings.some(bk => bk.id === newId));
        return newId;
    };
    const formik = useFormik({
        initialValues: {
            diaChi: "",
            ghiChu: "",
            ngayHen: "",
            gioHen: "",
            thanhToan: "cash"
        },
        validationSchema: Yup.object({
            diaChi: Yup.string().required("Vui lòng nhập địa chỉ!"),
            ngayHen: Yup.string().required("Chọn ngày hẹn!"),
            gioHen: Yup.string().required("Chọn giờ hẹn!"),
        }),
        onSubmit: async (values) => {
            try {
                const invoiceId = await generateInvoiceId();
                const bookingId = await generateBookingId();
                const created = new Date().toISOString().slice(0, 10);

                // Tạo invoice
                const newInvoice = {
                    id: invoiceId,
                    staffId: service.creator,
                    userId: user.id,
                    serviceId: service.id,
                    diaChi: values.diaChi,
                    tongTien: service.price,
                    thanhToan: values.thanhToan,
                    status: "pending",
                    created,
                    creator: "ADMIN01"
                };
                // Tạo booking
                const newBooking = {
                    id: bookingId,
                    customerId: user.id,
                    staffId: service.creatorId,
                    serviceId: service.id,
                    date: values.ngayHen,
                    time: values.gioHen,
                    status: "pending", // staff sẽ accept/reject sau
                    note: values.ghiChu
                };

                // Gửi lên API
                await axios.post("http://localhost:3001/invoices", newInvoice);
                await axios.post("http://localhost:3001/bookings", newBooking);

                alert("Đặt dịch vụ thành công!");
                onClose();
            } catch (err) {
                console.error("Lỗi khi đặt dịch vụ:", err);
                alert("Có lỗi xảy ra khi đặt dịch vụ.");
            }
        }
    });

    return (
        <div className="popup-overlay">
            <div className="popup">
                <h3 className="booking-title">Đặt dịch vụ: {service.name}</h3>
                <form className="booking-form" onSubmit={formik.handleSubmit}>
                    <p><b className="booking-form-b">Nhân viên:</b> {service.creatorName}</p>
                    <p><b className="booking-form-b">Giá:</b> {service.price.toLocaleString()} VND</p>
                    <p><b className="booking-form-b">Số điện thoại:</b> {user.phone}</p>

                    <div className="booking-address">
                        <label className="booking-form-b">Địa chỉ:</label>
                        <input
                            name="diaChi"
                            placeholder="Nhập địa chỉ"
                            value={formik.values.diaChi}
                            onChange={formik.handleChange}
                        />
                        {formik.errors.diaChi && <p className="error">{formik.errors.diaChi}</p>}
                    </div>

                    <div className="booking-address">
                        <label className="booking-form-b">Ghi chú:</label>
                        <textarea
                            name="ghiChu"
                            placeholder="Ghi chú"
                            value={formik.values.ghiChu}
                            onChange={formik.handleChange}
                        />
                    </div>
                    <div className="booking-date">
                        <label className="booking-form-b">Ngày hẹn: </label>
                        <input type="date" name="ngayHen" value={formik.values.ngayHen} onChange={formik.handleChange} />
                    </div>

                    <div className="booking-date">
                        <label className="booking-form-b">Giờ hẹn: </label>
                        <input type="time" name="gioHen" value={formik.values.gioHen} onChange={formik.handleChange} />
                    </div>
                    <div className="booking-payment">
                        <label className="booking-form-b">PTTT: </label>
                        <select name="thanhToan" value={formik.values.thanhToan} onChange={formik.handleChange}>
                            <option value="cash">Tiền mặt</option>
                            <option value="bank">Chuyển khoản</option>
                        </select>
                    </div>


                    <div className="popup-actions">
                        <button type="submit" className="btnConfirm">Xác nhận</button>
                        <button type="button" className="btn btnClose" onClick={onClose}>Đóng</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default BookingForm;
