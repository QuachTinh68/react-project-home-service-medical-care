import classNames from "classnames";

const DetailServices = (props) => {
      const {
            mode,
            methods: formik,
            errors,
            values,
            handleClosedForm,
            handleAddNewOrChangeServices,
            categoryOptions = [],
      } = props;

      return (
            <div className="services-form">
                  <h3>
                        {mode === "add"
                              ? "Thêm Dịch Vụ"
                              : mode === "view"
                                    ? "Chi tiết Dịch Vụ"
                                    : "Sửa Dịch Vụ"}
                  </h3>
                  <form onSubmit={formik.handleSubmit}>
                        <div className="input-wrapper">
                              <input
                                    name="id"
                                    value={values.id}
                                    onChange={formik.handleChange}
                                    disabled
                                    placeholder="Mã Dịch Vụ"
                              />
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["name"] })}
                                    name="name"
                                    value={values.name}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                                    placeholder="Tên Dịch Vụ"
                              />
                              {errors["name"] && <p className="error-message">{errors["name"]}</p>}
                        </div>
                        <div className="input-wrapper">
                              <select
                                    name="categoryId"
                                    value={values.categoryId}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                              >
                                    <option value="">-- Chọn phân loại --</option>
                                    {categoryOptions.map((cat) => (
                                          <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                          </option>
                                    ))}
                              </select>
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["price"] })}
                                    name="price"
                                    type="number"
                                    value={values.price}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                                    placeholder="Giá dịch vụ"
                              />
                              {errors["price"] && <p className="error-message">{errors["price"]}</p>}
                        </div>
                        <div className="input-wrapper">
                              <input
                                    className={classNames({ error: !!errors["description"] })}
                                    name="description"
                                    value={values.description}
                                    onChange={formik.handleChange}
                                    disabled={mode === "view"}
                                    placeholder="Mô tả"
                              />
                              {errors["description"] && (
                                    <p className="error-message">{errors["description"]}</p>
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
                                    <option value="pending">Chờ duyệt</option>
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
                              <input
                                    name="creator"
                                    value={values.creator}
                                    onChange={formik.handleChange}
                                    disabled
                                    placeholder="Người tạo"
                              />
                        </div>

                        <div className="form-actions">
                              {mode === "add" && (
                                    <button
                                          type="submit"
                                          className="btn btnConfirm"

                                    >
                                          Xác nhận
                                    </button>
                              )}
                              {mode === "edit" && (
                                    <button
                                          type="submit"
                                          className="btn btnSave"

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

export default DetailServices;
