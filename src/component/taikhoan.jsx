import React, { useState } from "react";
import "../css/taikhoan.css";
import DetailAccount from "./DetailAccount";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PHONE_REGEX } from "utils/constant";

const ACCOUNT_INITIAL_VALUES = {
      id: "",
      name: "",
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

const initialAccounts = [
      {
            id: "admin1",
            name: "Nguyễn Văn A",
            email: "vana@gmail.com",
            phone: "0901234567",
            role: "admin",
            dob: "1990-01-01",
            address: "123 Đường A, Quận 1, TP.HCM",
            status: "active",
            created: "2023-01-10",
            history: [
                  { time: "2024-07-15 09:00", action: "Đăng nhập hệ thống" },
                  { time: "2024-07-15 09:05", action: "Cập nhật hồ sơ" },
            ],
      },
      {
            id: "user2",
            name: "Trần Thị B",
            email: "thib@gmail.com",
            phone: "0902345678",
            role: "customer",
            dob: "1992-02-02",
            address: "456 Đường B, Quận 2, TP.HCM",
            status: "inactive",
            created: "2023-03-05",
            history: [{ time: "2024-07-15 19:05", action: "Cập nhật hồ sơ" }],
      },
      {
            id: "MS01",
            name: "Bác sĩ Demo 1",
            email: "doctor1@demo.com",
            phone: "0903456789",
            role: "medicalstaff",
            dob: "1985-03-03",
            address: "789 Đường C, Quận 3, TP.HCM",
            status: "active",
            created: "2023-02-12",
            history: [{ time: "2024-07-16 08:45", action: "Thêm dịch vụ mới" }],
      },
      {
            id: "user3",
            name: "Lê Văn C",
            email: "levanc@gmail.com",
            phone: "0904567890",
            role: "customer",
            dob: "1993-03-03",
            address: "Quận 3, TP.HCM",
            status: "active",
            created: "2023-04-01",
            history: [{ time: "2024-07-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "user4",
            name: "Ngô Văn D",
            email: "ngovand@gmail.com",
            phone: "0905678901",
            role: "customer",
            dob: "1994-04-04",
            address: "Quận 4, TP.HCM",
            status: "inactive",
            created: "2023-05-01",
            history: [{ time: "2024-07-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "user5",
            name: "Phạm Thị E",
            email: "phamthe@gmail.com",
            phone: "0906789012",
            role: "customer",
            dob: "1995-05-05",
            address: "Quận 5, TP.HCM",
            status: "active",
            created: "2023-06-01",
            history: [{ time: "2025-07-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "user6",
            name: "Trần Văn F",
            email: "tranvanf@gmail.com",
            phone: "0907890123",
            role: "customer",
            dob: "1996-06-06",
            address: "Quận 6, TP.HCM",
            status: "inactive",
            created: "2023-07-01",
            history: [{ time: "2024-08-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "user7",
            name: "Lê Thị G",
            email: "lethig@gmail.com",
            phone: "0908901234",
            role: "customer",
            dob: "1997-07-07",
            address: "Quận 7, TP.HCM",
            status: "active",
            created: "2023-08-01",
            history: [{ time: "2024-07-20 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "MS02",
            name: "Bác sĩ Demo 2",
            email: "doctor2@demo.com",
            phone: "0909012345",
            role: "medicalstaff",
            dob: "1986-08-08",
            address: "Quận 8, TP.HCM",
            status: "inactive",
            created: "2023-09-01",
            history: [{ time: "2024-09-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "MS03",
            name: "Bác sĩ Demo 3",
            email: "doctor3@demo.com",
            phone: "0910123456",
            role: "medicalstaff",
            dob: "1987-09-09",
            address: "Quận 9, TP.HCM",
            status: "active",
            created: "2023-10-01",
            history: [{ time: "2024-07-30 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "MS04",
            name: "Bác sĩ Demo 4",
            email: "doctor4@demo.com",
            phone: "0911234567",
            role: "medicalstaff",
            dob: "1988-10-10",
            address: "Quận 10, TP.HCM",
            status: "inactive",
            created: "2023-11-01",
            history: [{ time: "2024-06-25 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "MS05",
            name: "Bác sĩ Demo 5",
            email: "doctor5@demo.com",
            phone: "0912345678",
            role: "medicalstaff",
            dob: "1989-11-11",
            address: "Quận 11, TP.HCM",
            status: "active",
            created: "2023-12-01",
            history: [{ time: "2025-07-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "MS06",
            name: "Bác sĩ Demo 6",
            email: "doctor6@demo.com",
            phone: "0913456789",
            role: "medicalstaff",
            dob: "1990-12-12",
            address: "Quận 12, TP.HCM",
            status: "active",
            created: "2024-01-01",
            history: [{ time: "2025-07-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "MS07",
            name: "Bác sĩ Demo 7",
            email: "doctor7@demo.com",
            phone: "0914567890",
            role: "medicalstaff",
            dob: "1991-01-13",
            address: "Quận Bình Thạnh, TP.HCM",
            status: "inactive",
            created: "2024-02-01",
            history: [{ time: "2023-07-15 09:05", action: "Tạo tài khoản" }],
      },
      {
            id: "user8",
            name: "Nguyễn Văn H",
            email: "vanh@gmail.com",
            phone: "0915678901",
            role: "customer",
            dob: "1998-08-08",
            address: "Quận Tân Bình, TP.HCM",
            status: "active",
            created: "2023-03-03",
            history: [{ time: "2025-10-15 09:05", action: "Tạo tài khoản" }],
      },
];

function TaiKhoan() {
      //gán data
      const [accounts, setAccounts] = useState(initialAccounts);
      //tạo state điều khiển
      const [mode, setMode] = useState("list"); // list | add | view | edit
      //generate tự động id
      const generateUniqueId = (role) => {
            let prefix =
                  role === "admin" ? "admin" : role === "medicalstaff" ? "MS" : "user";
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

                  setAccounts((prev) => [...prev, newAccount]);
                  setMode("list");
                  resetForm();
                  alert("Thêm tài khoản thành công!");
                  return;
            }

            setAccounts((prev) => prev.map((acc) => (acc.id === id ? values : acc)));
            setMode("list");
            resetForm();
            alert("Cập nhật tài khoản thành công!");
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
                                                                              setAccounts((prev) =>
                                                                                    prev.filter((a) => a.id !== acc.id)
                                                                              );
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

export default TaiKhoan;
