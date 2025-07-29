import classNames from "classnames";

const DetailAccount = (props) => {
      const {
            mode,
            methods: formik,
            errors,
            values,
            handleClosedForm,
            handleAddNewOrChangeAccount,
      } = props;

      return (
            <div className="account-form">
                  <h3>
                        {mode === "add"
                              ? "Thêm Tài khoản"
                              : mode === "view"
                                    ? "Chi tiết Tài khoản"
                                    : "Sửa Tài khoản"}
                  </h3>
                  <form onSubmit={formik.handleSubmit}>
                        <div className="input-wrapper">
                              <input
                                    name="id"
                                    value={values.id}
                                    onChange={formik.handleChange}
                                    disabled
                                    placeholder="Mã tài khoản"
                              />
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["name"] })}
                                    name="name"
                                    value={values.name}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                                    placeholder="Họ và tên"
                              />
                              {errors["name"] && <p className="error-message">{errors["name"]}</p>}
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["email"] })}
                                    name="email"
                                    value={values.email}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                                    placeholder="Email"
                              />
                              {errors["email"] && (
                                    <p className="error-message">{errors["email"]}</p>
                              )}
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["phone"] })}
                                    name="phone"
                                    value={values.phone}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                                    placeholder="Số điện thoại"
                              />
                              {errors["phone"] && (
                                    <p className="error-message">{errors["phone"]}</p>
                              )}
                        </div>
                        <div className="input-wrapper">
                              <select
                                    className={classNames({ error: !!errors["role"] })}
                                    name="role"
                                    value={values.role}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                              >
                                    <option value="">-- Vai trò --</option>
                                    <option value="admin">Admin</option>
                                    <option value="customer">Khách hàng</option>
                                    <option value="medicalstaff">MedicalStaff</option>
                              </select>
                              {errors["role"] && <p className="error-message">{errors["role"]}</p>}
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["dob"] })}
                                    name="dob"
                                    type="date"
                                    value={values.dob}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                              />
                              {errors["dob"] && <p className="error-message">{errors["dob"]}</p>}
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["address"] })}
                                    name="address"
                                    value={values.address}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                                    placeholder="Địa chỉ"
                              />
                              {errors["address"] && (
                                    <p className="error-message">{errors["address"]}</p>
                              )}
                        </div>
                        <div className="input-wrapper">
                              <select
                                    name="status"
                                    value={values.status}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                              >
                                    <option value="active">Hoạt động</option>
                                    <option value="inactive">Bị khóa</option>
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
                              <textarea
                                    className="input-history"
                                    value={values.history
                                          ?.map((h) => `${h.time} - ${h.action}`)
                                          .join("\n")}
                                    onChange={formik.handleChange}
                                    disabled
                                    placeholder="Lịch sử hoạt động"
                                    rows={5}
                              ></textarea>
                        </div>

                        <div className="form-actions">
                              {mode === "add" && (
                                    <button
                                          type="submit"
                                          className="btn btnConfirm"
                                          onClick={() => handleAddNewOrChangeAccount(mode)}
                                    >
                                          Xác nhận
                                    </button>
                              )}
                              {mode === "edit" && (
                                    <button
                                          type="submit"
                                          className="btn btnSave"
                                          onClick={() => handleAddNewOrChangeAccount(mode)}
                                    >
                                          Lưu
                                    </button>
                              )}
                              <button className="btn btnClose" onClick={() => handleClosedForm()}>
                                    Đóng
                              </button>
                        </div>
                  </form>
            </div>
      );
};

export default DetailAccount;
