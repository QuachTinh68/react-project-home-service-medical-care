import React, { useEffect, useState } from "react";
import "../css/taikhoan.css";
import DetailAccount from "./DetailAccount";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PHONE_REGEX } from "utils/constant";
import axios from "axios";

const ACCOUNT_INITIAL_VALUES = {
      id: "",
      name: "",
      password: "",
      email: "",
      phone: "",
      dob: "",
      address: "",
      role: "",
      status: "active",
      created: "",
      history: [],
};

const ValidateAccountSchema = Yup.object().shape({
      name: Yup.string().required("Họ và tên không được để trống!!"),
      email: Yup.string()
            .email("Email không đúng định dạng!!")
            .required("Email không được để trống!!"),
      phone: Yup.string()
            .required("Số điện thoại không được để trống!!")
            .matches(PHONE_REGEX, "Số điện thoại không đúng định dạng!!"),
      dob: Yup.string().required("Ngày tháng năm sinh không được để trống"),
      address: Yup.string().required("Địa chỉ liên lạc không được để trống"),
      role: Yup.string().required("Role không được để trống"),
});

const roleMap = {
      admin: "Admin",
      customer: "Khách hàng",
      medicalstaff: "MedicalStaff",
};


function Account() {
      //gán data
      const [accounts, setAccounts] = useState([]);

      useEffect(() => {
            axios.get("http://localhost:3001/users")
                  .then(res => setAccounts(res.data))
                  .catch(err => console.error("Lỗi tải danh sách tài khoản:", err));
      }, []);
      //tạo state điều khiển
      const [mode, setMode] = useState("list"); // list | add | view | edit
      //generate tự động id
      const generateUniqueId = (role) => {
            let prefix =
                  role === "admin" ? "ADMIN" : role === "medicalstaff" ? "MS" : "USER";
            let index = 1;
            let newId = "";
            do {
                  newId = `${prefix}${index}`;
                  index++;
            } while (accounts.some((acc) => acc.id === newId));
            return newId;
      };
      //gán biến để filter và search
      const [searchTerm, setSearchTerm] = useState("");
      const [filterRole, setFilterRole] = useState("");
      const [filterStatus, setFilterStatus] = useState("");

      // Lọc dữ liệu theo tìm kiếm và bộ lọc
      const filteredAccounts = accounts.filter((acc) => {
            const lowerSearch = searchTerm.toLowerCase();

            const matchSearch =
                  acc.id.toLowerCase().startsWith(lowerSearch) ||
                  acc.name.toLowerCase().startsWith(lowerSearch);
            const matchRole = filterRole === "" || acc.role === filterRole;
            const matchStatus = filterStatus === "" || acc.status === filterStatus;

            return matchSearch && matchRole && matchStatus;
      });

      //set page và số data phân trang
      const [currentPage, setCurrentPage] = useState(1);
      const itemsPerPage = 10;

      // Tính tổng số trang
      const totalPages = Math.ceil(filteredAccounts.length / itemsPerPage);

      // Cắt dữ liệu theo trang
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentItems = filteredAccounts.slice(
            indexOfFirstItem,
            indexOfLastItem
      );

      //   Các giá trị sử dụng của form quản lý bởi formik
      const {
            values,
            errors,
            isValid,
            resetForm,
            setValues,
            validateForm,
            validateField,
            ...methods
      } = useFormik({
            initialValues: ACCOUNT_INITIAL_VALUES,
            onSubmit: async (values) => {
                  await handleAddNewOrChangeAccount(mode);
            },
            validationSchema: ValidateAccountSchema,
            validateOnChange: false,
      });

      //   Hàm validation khi nhấn lưu
      const handleAddNewOrChangeAccount = async (action) => {
            const { id, role } = values;
            // validation form
            const isErrors = await validateForm();
            // Nếu có lỗi thì k làm gì
            if (Object.keys(isErrors).length > 0) {
                  return;
            }
            // Nếu acction là add
            if (action === "add") {
                  const newId = generateUniqueId(role);
                  const created = new Date().toISOString().slice(0, 10);

                  const newAccount = {
                        ...values,
                        id: newId,
                        created,
                        status: values.status || "active", // đảm bảo không bị rỗng
                        history: [
                              { time: new Date().toLocaleString("vi-VN"), action: "Tạo tài khoản" },
                        ],
                  };

                  axios.post("http://localhost:3001/users", newAccount)
                        .then(res => {
                              setAccounts(prev => [...prev, res.data]);
                              alert("Thêm tài khoản thành công!");
                              setMode("list");
                              resetForm();
                        })
                        .catch(err => {
                              console.error("Lỗi khi thêm tài khoản:", err);
                              alert("Thêm tài khoản thất bại!");
                        });
                  setMode("list");
                  resetForm();
                  return;
            }

            axios.put(`http://localhost:3001/users/${id}`, values)
                  .then(res => {
                        setAccounts(prev =>
                              prev.map(acc => (acc.id === id ? res.data : acc))
                        );
                        alert("Cập nhật tài khoản thành công!");
                        setMode("list");
                        resetForm();
                  })
                  .catch(err => {
                        console.error("Lỗi khi cập nhật:", err);
                        alert("Cập nhật tài khoản thất bại!");
                  });

            setMode("list");
            resetForm();
      };

      const handleClosedForm = () => {
            setMode("list");
            resetForm();
      };

      const goToPage = (pageNumber) => {
            setCurrentPage(pageNumber);
      };

      return (
            <main className="account-container">
                  {mode === "list" && (
                        <>
                              <h2 className="title">Danh sách tài khoản toàn hệ thống:</h2>
                              <div className="filter-group">
                                    <input
                                          id="searchUserInput"
                                          type="text"
                                          placeholder="Tìm kiếm tài khoản..."
                                          value={searchTerm}
                                          onChange={(e) => {
                                                setSearchTerm(e.target.value);
                                                setCurrentPage(1);
                                          }}
                                    />
                                    <select
                                          id="filterSelectRole"
                                          value={filterRole}
                                          onChange={(e) => {
                                                setFilterRole(e.target.value);
                                                setCurrentPage(1);
                                          }}
                                    >
                                          <option value="">Tất cả vai trò</option>
                                          <option value="admin">Admin</option>
                                          <option value="customer">Khách hàng</option>
                                          <option value="medicalstaff">MedicalStaff</option>
                                    </select>
                                    <select
                                          id="filterSelectStatus"
                                          value={filterStatus}
                                          onChange={(e) => {
                                                setFilterStatus(e.target.value);
                                                setCurrentPage(1);
                                          }}
                                    >
                                          <option value="">Tất cả trạng thái</option>
                                          <option value="active">Hoạt động</option>
                                          <option value="inactive">Bị khóa</option>
                                    </select>
                                    <button
                                          className="btn-add"
                                          onClick={() => {
                                                setMode("add");
                                          }}
                                    >
                                          THÊM
                                    </button>
                              </div>

                              <table className="table table-hover bg-white rounded shadow-sm">
                                    <thead>
                                          <tr>
                                                <th>Mã</th>
                                                <th>Họ tên</th>
                                                <th>Email</th>
                                                <th>Vai trò</th>
                                                <th>Trạng thái</th>
                                                <th>Thao tác</th>
                                          </tr>
                                    </thead>
                                    <tbody>
                                          {currentItems.map((acc, index) => (
                                                <tr key={index} className="table-row">
                                                      <td>{acc.id}</td>
                                                      <td>{acc.name}</td>
                                                      <td>{acc.email}</td>
                                                      <td>{roleMap[acc.role]}</td>
                                                      <td>
                                                            <span>
                                                                  <i
                                                                        className={`fa-solid ${acc.status === "active"
                                                                              ? "fa-circle-check"
                                                                              : "fa-circle-xmark"
                                                                              }`}
                                                                  ></i>
                                                                  {acc.status === "active" ? "Hoạt động" : "Bị khóa"}
                                                            </span>
                                                      </td>
                                                      <td>
                                                            <button
                                                                  className="btn btnView"
                                                                  onClick={() => {
                                                                        // setForm(acc);
                                                                        // Set value vào form
                                                                        setValues(acc);
                                                                        setMode("view");
                                                                  }}
                                                            >
                                                                  Xem
                                                            </button>
                                                            <button
                                                                  className="btn btn-edit"
                                                                  onClick={() => {
                                                                        // setForm(acc);
                                                                        // Set value vào form
                                                                        setValues(acc);
                                                                        setMode("edit");
                                                                  }}
                                                            >
                                                                  Sửa
                                                            </button>
                                                            <button
                                                                  className="btn btn-delete"
                                                                  onClick={() => {
                                                                        if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
                                                                              axios.delete(`http://localhost:3001/users/${acc.id}`)
                                                                                    .then(() => {
                                                                                          setAccounts(prev => prev.filter((a) => a.id !== acc.id));
                                                                                          alert("Xóa tài khoản thành công!");
                                                                                    })
                                                                                    .catch(err => {
                                                                                          console.error("Lỗi xóa:", err);
                                                                                          alert("Xóa tài khoản thất bại!");
                                                                                    });
                                                                        }
                                                                  }}
                                                            >
                                                                  Xóa
                                                            </button>
                                                      </td>
                                                </tr>
                                          ))}
                                    </tbody>
                              </table>
                        </>
                  )}
                  {mode !== "list" && (
                        <DetailAccount
                              methods={methods}
                              values={values}
                              errors={errors}
                              mode={mode}
                              handleClosedForm={handleClosedForm}
                              handleAddNewOrChangeAccount={handleAddNewOrChangeAccount}
                        />
                  )}
                  {mode === "list" && (
                        <div className="pagination">
                              <button
                                    className="page-btn"
                                    onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                              >
                                    Trang trước
                              </button>
                              {[...Array(totalPages)].map((_, index) => (
                                    <button
                                          key={index}
                                          className={`page-btn ${currentPage === index + 1 ? "active" : ""
                                                }`}
                                          onClick={() => goToPage(index + 1)}
                                    >
                                          {index + 1}
                                    </button>
                              ))}
                              <button
                                    className="page-btn page-btn-after"
                                    onClick={() => goToPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                              >
                                    Trang sau
                              </button>
                        </div>
                  )}
            </main>
      );
}

export default Account;
