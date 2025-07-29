import React, { useEffect, useState } from "react";
import "../../css/Category.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import DetailCategory from "./DetailCategory";

const SERVICECATEGORY_INITIAL_VALUES = {
      id: "",
      name: "",
      description: "",
      status: "active",
      serviceCount: 0,
      created: "",
      creator: "",
};

const ValidateCategorychema = Yup.object().shape({
      name: Yup.string().required("Tên phân loại không được để trống!!"),
      description: Yup.string().required("Mô tả không được để trống!!"),
});


function ServicesCategory() {
      //gán data
      const [categories, setCategories] = useState([]);

      //lưu data account đang đăng Nhập
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));

      useEffect(() => {
            axios.get("http://localhost:3001/servicesCategory")
                  .then(res => setCategories(res.data))
                  .catch(err => console.error("Lỗi tải danh sách phân loại:", err));
      }, []);
      //tạo state điều khiển
      const [mode, setMode] = useState("list"); // list | add | view | edit
      //generate tự động id
      const generateUniqueId = (categories) => {
            let index = 1;
            let newId = "";
            do {
                  const paddedIndex = index.toString().padStart(2, "0");
                  newId = `CAT${paddedIndex}`;
                  index++;
            } while (categories.some((cat) => cat.id === newId));
            return newId;
      };
      //gán biến để filter và search
      const [searchTerm, setSearchTerm] = useState("");
      const [filterStatus, setFilterStatus] = useState("");


      // Lọc dữ liệu theo tìm kiếm và bộ lọc
      const filteredCategories = categories.filter((cat) => {
            const lowerSearch = searchTerm.toLowerCase();

            const matchSearch =
                  cat.id.toLowerCase().startsWith(lowerSearch) ||
                  cat.name.toLowerCase().startsWith(lowerSearch);
            const matchStatus = filterStatus === "" || cat.status === filterStatus;

            return matchSearch && matchStatus;
      });

      //set page và số data phân trang
      const [currentPage, setCurrentPage] = useState(1);
      const itemsPerPage = 10;

      // Tính tổng số trang
      const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);

      // Cắt dữ liệu theo trang
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentItems = filteredCategories.slice(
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
            initialValues: SERVICECATEGORY_INITIAL_VALUES,
            onSubmit: async (values) => {
                  await handleAddNewOrChangeCategory(mode);
            },
            validationSchema: ValidateCategorychema,
            validateOnChange: false,
      });

      //   Hàm validation khi nhấn lưu
      const handleAddNewOrChangeCategory = async (action) => {
            const { id } = values;
            // validation form
            const isErrors = await validateForm();
            // Nếu có lỗi thì k làm gì
            if (Object.keys(isErrors).length > 0) {
                  return;
            }
            // Nếu acction là add
            if (action === "add") {
                  const newId = generateUniqueId(categories);
                  const created = new Date().toISOString().slice(0, 10);

                  const newCategories = {
                        ...values,
                        id: newId,
                        created,
                        creator: currentUser.id,
                        status: values.status || "active",
                  };

                  axios.post("http://localhost:3001/servicesCategory", newCategories)
                        .then(res => {
                              setCategories(prev => [...prev, res.data]);
                              alert("Thêm phân loại thành công!");
                              setMode("list");
                              resetForm();
                        })
                        .catch(err => {
                              console.error("Lỗi khi thêm phân loại:", err);
                              alert("Thêm phân loại thất bại!");
                        });
                  setMode("list");
                  resetForm();
                  return;
            }

            axios.put(`http://localhost:3001/servicesCategory/${id}`, values)
                  .then(res => {
                        setCategories(prev =>
                              prev.map(cat => (cat.id === id ? res.data : cat))
                        );
                        alert("Cập nhật phân loại thành công!");
                        setMode("list");
                        resetForm();
                  })
                  .catch(err => {
                        console.error("Lỗi khi cập nhật:", err);
                        alert("Cập nhật phân loại thất bại!");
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
            <main className="category-container">
                  {mode === "list" && (
                        <>
                              <h2 className="title">Danh sách phân loại toàn hệ thống:</h2>
                              <div className="filter-group">
                                    <input
                                          id="searchCategoryInput"
                                          type="text"
                                          placeholder="Tìm kiếm phân loại..."
                                          value={searchTerm}
                                          onChange={(e) => {
                                                setSearchTerm(e.target.value);
                                                setCurrentPage(1);
                                          }}
                                    />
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
                                          <option value="pending">Chờ duyệt</option>
                                          <option value="inactive">Bị khóa</option>
                                    </select>
                                    <button
                                          className="btnAddCategory"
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
                                                <th>Mã phân loại</th>
                                                <th>Tên phân loại</th>
                                                <th>Mô tả</th>
                                                <th>Trạng thái</th>
                                                <th>Số dịch vụ quản lý</th>
                                                <th>Ngày tạo</th>
                                                <th>Người tạo</th>
                                                <th>Thao tác</th>
                                          </tr>
                                    </thead>
                                    <tbody>
                                          {currentItems.map((cat, index) => (
                                                <tr key={index} className="table-row">
                                                      <td>{cat.id}</td>
                                                      <td>{cat.name}</td>
                                                      <td>{cat.description}</td>
                                                      <td>
                                                            <span>
                                                                  {cat.status === "active" ? "Hoạt động" : cat.status === "pending" ? "Chờ duyệt"
                                                                        : "Bị khóa"}
                                                            </span>
                                                      </td>
                                                      <td>{cat.serviceCount}</td>
                                                      <td>{cat.created}</td>
                                                      <td>{cat.creator}</td>
                                                      <td className="managerBtn">
                                                            <button
                                                                  className="btn btnView"
                                                                  onClick={() => {
                                                                        // setForm(acc);
                                                                        // Set value vào form
                                                                        setValues(cat);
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
                                                                        setValues(cat);
                                                                        setMode("edit");
                                                                  }}
                                                            >
                                                                  Sửa
                                                            </button>
                                                            <button
                                                                  className="btn btn-delete"
                                                                  onClick={() => {
                                                                        if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
                                                                              axios.delete(`http://localhost:3001/servicesCategory/${cat.id}`)
                                                                                    .then(() => {
                                                                                          setCategories(prev => prev.filter((c) => c.id !== c.id));
                                                                                          alert("Xóa phân loại thành công!");
                                                                                    })
                                                                                    .catch(err => {
                                                                                          console.error("Lỗi xóa:", err);
                                                                                          alert("Xóa phân loại thất bại!");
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
                        <DetailCategory
                              methods={methods}
                              values={values}
                              errors={errors}
                              mode={mode}
                              handleClosedForm={handleClosedForm}
                              handleAddNewOrChangeCategory={handleAddNewOrChangeCategory}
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

export default ServicesCategory;
