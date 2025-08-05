import classNames from "classnames";
const getRoleLabel = (role) => {
    switch (role) {
        case "customer":
            return "Khách hàng";
        case "medicalstaff":
            return "Bác Sĩ";
        case "admin":
            return "Admin";
        default:
            return role || "";
    }
};
const InforAccountForm = ({
    values = {},
    errors = {},
    isEditing = false,
    handleChange,
    handleSave,
    handleCancelEdit,
    handleStartEdit,
}) => {
    return (
        <div className="user-profile-container">

            <div className="user-info-form">
                <h2>Thông tin cá nhân</h2>
                <label className="input-wrapper">Mã tài khoản:
                    <input value={values.id || ""} disabled />
                </label>

                <label className="input-wrapper">Họ tên:
                    <input
                        name="name"
                        value={values.name || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={classNames({ error: !!errors.name })}
                    />
                    {errors.name && <p className="error-message">{errors.name}</p>}
                </label>

                <label className="input-wrapper">Email:
                    <input
                        name="email"
                        value={values.email || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={classNames({ error: !!errors.email })}
                    />
                    {errors.email && <p className="error-message">{errors.email}</p>}
                </label>

                <label className="input-wrapper">Số điện thoại:
                    <input
                        name="phone"
                        value={values.phone || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={classNames({ error: !!errors.phone })}
                    />
                    {errors.phone && <p className="error-message">{errors.phone}</p>}
                </label>

                <label className="input-wrapper">Vai trò:
                    <input value={getRoleLabel(values.role) || ""} disabled />
                </label>

                <label className="input-wrapper">Ngày sinh:
                    <input
                        name="dob"
                        type="date"
                        value={values.dob || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={classNames({ error: !!errors.dob })}
                    />
                    {errors.dob && <p className="error-message">{errors.dob}</p>}
                </label>

                <label className="input-wrapper">Địa chỉ:
                    <input
                        name="address"
                        value={values.address || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={classNames({ error: !!errors.address })}
                    />
                    {errors.address && <p className="error-message">{errors.address}</p>}
                </label>

                <label className="input-wrapper">Trạng thái:
                    <input value={values.status || ""} disabled />
                </label>

                <label className="input-wrapper">Ngày tạo:
                    <input value={values.created || "N/A"} disabled />
                </label>

                <label className="input-wrapper">Lần thay đổi gần nhất:
                    <textarea
                        className="input-history"
                        value={
                            values.history?.map(h => `${h.time} - ${h.action}`).join("\n") || ""
                        }
                        disabled
                        rows={5}
                        placeholder="Lịch sử hoạt động"
                    ></textarea>
                </label>

                <div className="actions">
                    {isEditing ? (
                        <>
                            <button className="btn btnSaving" type="button" onClick={handleSave}>Lưu</button>
                            <button className="btn btnClosing" type="button" onClick={handleCancelEdit}>Hoàn tác</button>
                        </>
                    ) : (
                        <button className="btn btn-editing" type="button" onClick={handleStartEdit}>Chỉnh sửa</button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InforAccountForm;
