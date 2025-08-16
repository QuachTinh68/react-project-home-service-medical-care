import classNames from "classnames";
import { useEffect } from "react";

const InvoiceForm = (props) => {
    const {
        mode, // "view", "add", "edit"
        methods: formik,
        role,
        errors,
        values,
        handleClosedForm,
        handleAddNewOrChangeInvoice,
        serviceOptions = [],
        userOptions = [],
    } = props;


    // Cập nhật tổng tiền khi chọn dịch vụ
    useEffect(() => {
        if (values.serviceId) {
            const selectedService = serviceOptions.find(s => s.id === values.serviceId);
            if (selectedService) {
                formik.setFieldValue("tongTien", selectedService.price);
            }
        }
    }, [values.serviceId, serviceOptions]);
    // hàm check quyền sửa
    const canEditField = (fieldName) => {
        if (isView) return false;

        if (role === "admin") {
            // admin: có thể sửa status, service, staff, user
            if (["status", "staffId", "userId", "serviceId"].includes(fieldName)) return true;
            return false;
        }

        if (role === "customer") {
            // customer: chỉ sửa diaChi khi pending
            if (fieldName === "diaChi" && values.status === "pending") return true;
            return false;
        }

        return false;
    };
    const isView = mode === "view";
    return (
        <div className="invoice-form">
            <h3>
                {mode === "view"
                    ? "Chi Tiết Hóa Đơn"
                    : "Thêm Hóa Đơn"}
            </h3>
            <form onSubmit={formik.handleSubmit}>
                <div className="input-wrapper">
                    <input
                        name="id"
                        value={values.id}
                        onChange={formik.handleChange}
                        disabled
                        placeholder="Mã hóa đơn"
                    />
                </div>

                <div className="input-wrapper">
                    <select
                        name="staffId"
                        value={values.staffId}
                        onChange={formik.handleChange}
                        disabled={!canEditField("staffId")}
                    >
                        <option value="">-- Chọn nhân viên --</option>
                        {userOptions
                            .filter(u => u.role === "medicalstaff")
                            .map((u) => (
                                <option key={u.id} value={u.id}>
                                    {u.id} - {u.name}
                                </option>
                            ))}
                    </select>
                </div>

                <div className="input-wrapper">
                    <select
                        name="userId"
                        value={values.userId}
                        onChange={formik.handleChange}
                        disabled={!canEditField("userId")}
                    >
                        <option value="">-- Chọn khách hàng --</option>
                        {userOptions
                            .filter(u => u.role === "customer")
                            .map((u) => (
                                <option key={u.id} value={u.id}>
                                    {u.id} - {u.name}
                                </option>
                            ))}
                    </select>
                </div>

                <div className="input-wrapper">
                    <select
                        name="serviceId"
                        value={values.serviceId}
                        onChange={formik.handleChange}
                        disabled={!canEditField("serviceId")}
                    >
                        <option value="">-- Chọn dịch vụ --</option>
                        {serviceOptions.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.id} - {s.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="input-wrapper">
                    <input
                        className={classNames({ error: !!errors["diaChi"] })}
                        name="diachi"
                        value={values.diaChi}
                        onChange={formik.handleChange}
                        disabled={!canEditField("diaChi")}
                        placeholder="Địa chỉ"
                    />
                    {errors["diaChi"] && (
                        <p className="error-message">{errors["diaChi"]}</p>
                    )}
                </div>
                <div className="input-wrapper">
                    <input
                        name="tongTien"
                        value={(values.tongTien).toLocaleString()}
                        disabled
                        placeholder="Tổng tiền"
                    />
                </div>
                <div className="input-wrapper">
                    <select
                        name="thanhToan"
                        value={values.thanhToan}
                        onChange={formik.handleChange}
                        disabled={!canEditField("thanhToan")}
                    >
                        <option value="">Chọn phương thức thanh toán</option>
                        <option value="cash">Tiền mặt</option>
                        <option value="payment">Chuyển khoản</option>
                    </select>
                </div>
                <div className="input-wrapper">
                    <input
                        name="created"
                        value={values.created}
                        onChange={formik.handleChange}
                        disabled
                        placeholder="Ngày tạo"
                    />
                </div>

                <div className="input-wrapper">
                    <select
                        name="status"
                        value={values.status}
                        onChange={formik.handleChange}
                        disabled={!canEditField("status")}
                    >
                        <option value="">Chọn trạng thái</option>
                        <option value="completed">Hoàn thành</option>
                        <option value="pending">Đang xử lý</option>
                        <option value="refunded">Đã hoàn tiền</option>
                        <option value="cancelled">Đã hủy</option>
                    </select>
                </div>

                <div className="form-actions">
                    {mode !== "view" && (
                        <button type="submit" className="btn btnConfirm">
                            {mode === "add" ? "Xác nhận" : "Lưu"}
                        </button>
                    )}
                    <button type="button" className="btn btnClose" onClick={handleClosedForm}>
                        Đóng
                    </button>
                </div>
            </form>
        </div>
    );
};

export default InvoiceForm;
