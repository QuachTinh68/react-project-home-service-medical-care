import React, { useEffect, useState } from "react";
import "../../css/Services.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import DetailServices from "./DetailServices";

const SERVICES_INITIAL_VALUES = {
      id: "",
      name: "",
      description: "",
      categoryId: "",
      price: 0,
      status: "pending",
      created: "",
      creator: "",
};

const ValidateServiceschema = Yup.object().shape({
      name: Yup.string().required("Tên phân loại không được để trống!!"),
      description: Yup.string().required("Mô tả không được để trống!!"),
      categoryId: Yup.string().required("Phân loại không được để trống!!"),
      price: Yup.number()
            .min(0, "Giá không được âm!")
            .required("Giá không được để trống!!"),
});


function Services() {
      //gán data
      const [services, setServices] = useState([]);
      const [categories, setCategories] = useState([]);
      const [loading, setLoading] = useState(true);

      //lưu data account đang đăng Nhập
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));

      useEffect(() => {
            Promise.all([
                  axios.get("http://localhost:3001/services"),
                  axios.get("http://localhost:3001/servicesCategory"),
            ])
                  .then(([servicesRes, categoriesRes]) => {
                        setServices(servicesRes.data);
                        setCategories(categoriesRes.data);
                        setLoading(false);
                  })
                  .catch((err) => {
                        console.error("Lỗi khi tải dữ liệu:", err);
                        setLoading(false);
                  });
      }, []);
      //tạo state điều khiển
      const [mode, setMode] = useState("list"); // list | add | view | edit
      //generate tự động id
      const generateUniqueId = (services) => {
            let index = 1;
            let newId = "";
            do {
                  const paddedIndex = index.toString().padStart(2, "0");
                  newId = `SVC${paddedIndex}`;
                  index++;
            } while (categories.some((svc) => svc.id === newId));
            return newId;
      };
      //lấy tên category
      // const getCategoryName = (categoryId) => {
      //       const category = categories.find(c => c.id === categoryId);
      //       return category ? category.name : "Không rõ";
      // };
      //gán biến để filter và search
      const [searchTerm, setSearchTerm] = useState("");
      const [filterStatus, setFilterStatus] = useState("");
      const [priceFilter, setPriceFilter] = useState(""); // "", "<150", "150-250", ">250"
      const [categoryFilter, setCategoryFilter] = useState(""); // Mã phân loại hoặc ""


      // Lọc dữ liệu theo tìm kiếm và bộ lọc
      const filteredServices = services.filter((svc) => {
            const lowerSearch = searchTerm.toLowerCase();

            const matchSearch =
                  svc.id.toLowerCase().startsWith(lowerSearch) ||
                  svc.name.toLowerCase().startsWith(lowerSearch);

            const matchStatus = filterStatus === "" || svc.status === filterStatus;

            const matchCategory = categoryFilter === "" || svc.categoryId === categoryFilter;

            const price = Number(svc.price);
            let matchPrice = true;
            if (priceFilter === "<200000") matchPrice = price < 200000;
            else if (priceFilter === "200000-350000") matchPrice = price >= 200000 && price <= 350000;
            else if (priceFilter === ">350000") matchPrice = price > 350000;

            return matchSearch && matchStatus && matchCategory && matchPrice;
      });

      //set page và số data phân trang
      const [currentPage, setCurrentPage] = useState(1);
      const itemsPerPage = 10;

      // Tính tổng số trang
      const totalPages = Math.ceil(filteredServices.length / itemsPerPage);

      // Cắt dữ liệu theo trang
      const indexOfLastItem = currentPage * itemsPerPage;
      const indexOfFirstItem = indexOfLastItem - itemsPerPage;
      const currentItems = filteredServices.slice(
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
            initialValues: SERVICES_INITIAL_VALUES,
            onSubmit: async (values) => {
                  await handleAddNewOrChangeServices(mode);
            },
            validationSchema: ValidateServiceschema,
            validateOnChange: false,
      });

      //   Hàm validation khi nhấn lưu
      const handleAddNewOrChangeServices = async (action) => {
            const { id } = values;
            // validation form
            const isErrors = await validateForm();
            // Nếu có lỗi thì k làm gì
            if (Object.keys(isErrors).length > 0) {
                  return;
            }
            // Nếu acction là add
            if (action === "add") {
                  const newId = generateUniqueId(services);
                  const created = new Date().toISOString().slice(0, 10);

                  const newServices = {
                        ...values,
                        id: newId,
                        created,
                        creator: currentUser.id,
                        status: values.status || "active",
                  };
                  try {
                        //thêm dịch vụ vào api
                        axios.post("http://localhost:3001/services", newServices)
                        //tìm phân loại được chọn của dịch vụ mới
                        const selectedCategoryId = values.categoryId;
                        const category = categories.find(c => c.id === selectedCategoryId);

                        if (category) {
                              // 3. Tăng serviceCount
                              const updatedCategory = {
                                    ...category,
                                    serviceCount: (category.serviceCount || 0) + 1,
                              };
                              // 4. Cập nhật phân loại
                              await axios.put(`http://localhost:3001/servicesCategory/${category.id}`, updatedCategory);
                        }

                        alert("Thêm dịch vụ thành công!");
                        setMode("list");
                        resetForm();
                  } catch (err) {
                        console.error("Lỗi khi thêm dịch vụ:", err);
                        alert("Lỗi thêm dịch vụ hoặc cập nhật phân loại.");
                  }
            }
            if (action === "edit") {
                  try {
                        const res = await axios.put(`http://localhost:3001/services/${values.id}`, values);
                        setServices(prev =>
                              prev.map(service => (service.id === values.id ? res.data : service))
                        );

                        // Xử lý thay đổi categoryId và cập nhật serviceCount
                        const oldCategoryId = values.oldCategoryId;
                        const newCategoryId = values.categoryId;

                        if (oldCategoryId && oldCategoryId !== newCategoryId) {
                              try {
                                    // Giảm ở category cũ
                                    const oldCategoryRes = await axios.get(`http://localhost:3001/servicesCategory/${oldCategoryId}`);
                                    const oldCount = oldCategoryRes.data.serviceCount || 0;
                                    await axios.put(`http://localhost:3001/servicesCategory/${oldCategoryId}`, {
                                          ...oldCategoryRes.data,
                                          serviceCount: Math.max(0, oldCount - 1),
                                    });

                                    // Tăng ở category mới
                                    const newCategoryRes = await axios.get(`http://localhost:3001/servicesCategory/${newCategoryId}`);
                                    const newCount = newCategoryRes.data.serviceCount || 0;
                                    await axios.put(`http://localhost:3001/servicesCategory/${newCategoryId}`, {
                                          ...newCategoryRes.data,
                                          serviceCount: newCount + 1,
                                    });
                              } catch (err) {
                                    console.error("Lỗi cập nhật serviceCount:", err);
                                    alert("Cập nhật dịch vụ thành công nhưng lỗi cập nhật serviceCount.");
                              }
                        }

                        alert("Cập nhật dịch vụ thành công!");
                        setMode("list");
                        resetForm();
                  } catch (err) {
                        console.error("Lỗi khi cập nhật:", err);
                        alert("Cập nhật dịch vụ thất bại!");
                  }
            }

      };


      const handleClosedForm = () => {
            setMode("list");
            resetForm();
      };

      const goToPage = (pageNumber) => {
            setCurrentPage(pageNumber);
      };

      return (
            <main className="services-container">
                  {mode === "list" && (
                        <>
                              <h2 className="title">Danh sách dịch vụ toàn hệ thống:</h2>
                              <div className="filter-group">
                                    <input
                                          id="searchServicesInput"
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
                                    <select
                                          value={priceFilter}
                                          onChange={(e) => {
                                                setPriceFilter(e.target.value);
                                                setCurrentPage(1);
                                          }}
                                    >
                                          <option value="">Tất cả giá</option>
                                          <option value="<200000">Dưới 200000</option>
                                          <option value="200000-350000">Từ 200000 - 350000</option>
                                          <option value=">350000">Trên 350000</option>
                                    </select>

                                    <select
                                          value={categoryFilter}
                                          onChange={(e) => {
                                                setCategoryFilter(e.target.value);
                                                setCurrentPage(1);
                                          }}
                                    >
                                          <option value="">Tất cả phân loại</option>
                                          {categories.map((cat) => (
                                                <option key={cat.id} value={cat.id}>
                                                      {cat.id}
                                                </option>
                                          ))}
                                    </select>
                                    <button
                                          className="btnAdd"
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
                                                <th>Mã dịch vụ</th>
                                                <th>Tên dịch vụ</th>
                                                <th>Phân loại</th>
                                                <th>Giá thành</th>
                                                <th>Mô tả</th>
                                                <th>Trạng thái</th>
                                                <th>Ngày tạo</th>
                                                <th>Người tạo</th>
                                                <th>Thao tác</th>
                                          </tr>
                                    </thead>
                                    <tbody>
                                          {currentItems.map((svc, index) => (
                                                <tr key={index} className="table-row">
                                                      <td>{svc.id}</td>
                                                      <td>{svc.name}</td>
                                                      <td>{svc.categoryId}</td>
                                                      <td>{svc.price}</td>
                                                      <td>{svc.description}</td>
                                                      <td>
                                                            <span>
                                                                  {svc.status === "active" ? "Hoạt động" : svc.status === "pending" ? "Chờ duyệt"
                                                                        : "Bị khóa"}
                                                            </span>
                                                      </td>
                                                      <td>{svc.created}</td>
                                                      <td>{svc.creator}</td>
                                                      <td className="managerBtn">
                                                            <button
                                                                  className="btn btnView"
                                                                  onClick={() => {
                                                                        // setForm(acc);
                                                                        // Set value vào form
                                                                        setValues(svc);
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
                                                                        setValues(svc);
                                                                        setMode("edit");
                                                                  }}
                                                            >
                                                                  Sửa
                                                            </button>
                                                            <button
                                                                  className="btn btn-delete"
                                                                  onClick={() => {
                                                                        if (window.confirm("Bạn có chắc chắn muốn xóa?")) {
                                                                              axios.delete(`http://localhost:3001/servicesy/${svc.id}`)
                                                                                    .then(() => {
                                                                                          setCategories(prev => prev.filter((sv) => sv.id !== sv.id));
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
                        <DetailServices
                              methods={methods}
                              values={values}
                              errors={errors}
                              mode={mode}
                              handleClosedForm={handleClosedForm}
                              handleAddNewOrChangeServices={handleAddNewOrChangeServices}
                              categoryOptions={categories}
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

export default Services;
