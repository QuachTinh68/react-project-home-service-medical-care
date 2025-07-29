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
        getUserName = { getUserName },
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
                <div className="input-wrapper">
                    <input
                        name="id"
                        value={values.id}
                        onChange={formik.handleChange}
                        disabled
                        placeholder="Mã Hồ Sơ"
                    />
                </div>
                <div className="input-wrapper">
                    <input
                        name="userId"
                        value={values.userId}
                        onChange={formik.handleChange}
                        disabled={!canEdit}
                        placeholder="Mã Bệnh Nhân"
                    />
                </div>
                <div className="input-wrapper">
                    <input
                        name="userName"
                        value={getUserName(values.userId)}
                        disabled
                        placeholder="Tên Bệnh Nhân"
                    />
                </div>
                <div className="input-wrapper">
                    <input
                        className={classNames({ error: !!errors["tienSuBenh"] })}
                        name="tienSuBenh"
                        value={values.tienSuBenh}
                        onChange={formik.handleChange}
                        disabled={!canEdit}
                        placeholder="Tiền sử bệnh"
                    />
                    {errors["tienSuBenh"] && (
                        <p className="error-message">{errors["tienSuBenh"]}</p>
                    )}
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
                    <input
                        name="lastUpdated"
                        value={
                            Array.isArray(values.lanCapNhatGanNhat) && values.lanCapNhatGanNhat.length > 0
                                ? values.lanCapNhatGanNhat.at(-1).time
                                : ""
                        }
                        disabled
                        placeholder="Lần cập nhật gần nhất"
                    />
                </div>

                <div className="form-actions">
                    {canEdit && (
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

export default DetailMR;
