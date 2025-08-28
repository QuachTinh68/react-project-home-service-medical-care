import classNames from "classnames";

const DetailMR = (props) => {
    const {
        mode, // "view", "add", "edit"
        role, // "Admin", "Customer", "MedicalStaff"
        methods: formik,
        errors,
        values,
        handleClosedForm,
        handleAddNewOrChangeMR,
        getUserName,
    } = props;

    const isViewMode = mode === "view" || role === "admin";
    const isEditMode = role === "medicalstaff" && mode === "edit";
    const isAddMode = role === "customer" && mode === "add";

    const canEdit = isEditMode || isAddMode;

    return (
        <div className="medical-record-form">
            <h3>
                {mode === "view"
                    ? "Chi Tiết Hồ Sơ Bệnh Án"
                    : mode === "add"
                        ? "Thêm Hồ Sơ Bệnh Án"
                        : "Chỉnh Sửa Hồ Sơ Bệnh Án"}
            </h3>
            <form onSubmit={formik.handleSubmit}>
                {mode !== "add" && (
                    <div className="input-wrapper">
                        <label>Mã Hồ Sơ:</label>
                        <input
                            name="id"
                            value={values.id}
                            onChange={formik.handleChange}
                            disabled
                            placeholder="Mã Hồ Sơ"
                        />
                    </div>
                )}
                <div className="input-wrapper">
                    <label>Mã Bệnh Nhân:</label>
                    <input
                        name="userId"
                        value={values.userId}
                        onChange={formik.handleChange}
                        disabled
                        placeholder="Mã Bệnh Nhân"
                    />
                </div>
                <div className="input-wrapper">
                    <label>Tên bệnh nhân:</label>
                    <input
                        name="userName"
                        value={getUserName(values.userId)}
                        disabled
                        placeholder="Tên Bệnh Nhân"
                    />
                </div>
                <div className="input-wrapper">
                    <label>Nhóm máu:</label>
                    <select
                        name="nhomMau"
                        value={values.nhomMau}
                        onChange={formik.handleChange}
                        disabled={mode !== "add"}
                    >
                        <option value="">Chọn nhóm máu</option>
                        <option value="A">A</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B">B</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB">AB</option>
                        <option value="AB-">AB-</option>
                        <option value="O">O</option>
                        <option value="O-">O-</option>
                    </select>
                </div>
                <div className="input-wrapper">
                    <label>Tiền sử bệnh:</label>
                    <input
                        className={classNames({ error: !!errors["tienSuBenh"] })}
                        name="tienSuBenh"
                        value={values.tienSuBenh}
                        onChange={formik.handleChange}
                        disabled={mode !== "add"}
                        placeholder="Tiền sử bệnh"
                    />
                    {errors["tienSuBenh"] && (
                        <p className="error-message">{errors["tienSuBenh"]}</p>
                    )}
                </div>
                {mode !== "add" && (
                    <div className="input-wrapper">
                        <label>Ngày tạo</label>
                        <input
                            name="created"
                            value={values.created}
                            onChange={formik.handleChange}
                            disabled
                            placeholder="Ngày tạo"
                        />
                    </div>
                )}
                {Array.isArray(values.lanCapNhatGanNhat) && values.lanCapNhatGanNhat.length > 0 && (
                    <div className="input-wrapper">
                        <label>Lần cập nhật gần nhất:</label>
                        <textarea
                            value={`${values.lanCapNhatGanNhat.at(-1).time} - ${values.lanCapNhatGanNhat.at(-1).action}`}
                            disabled
                        />
                    </div>
                )}

                {mode === "edit" && role === "medicalstaff" && (
                    <div className="input-wrapper">
                        <label>Thêm ghi chú mới:</label>
                        <textarea
                            name="note"
                            value={values.note || ""}
                            onChange={formik.handleChange}
                            placeholder="Nhập nội dung cập nhật..."
                        />
                    </div>
                )}

                <div className="form-actions">
                    {mode === "add" && (
                        <button type="submit" className="btn btnConfirm">
                            Xác nhận
                        </button>
                    )}
                    {mode === "edit" && role === "medicalstaff" && (
                        <button type="submit" className="btn btnSave">
                            Cập nhật
                        </button>
                    )}
                    <button className="btn btnClose" type="button" onClick={handleClosedForm}>
                        Đóng
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DetailMR;
