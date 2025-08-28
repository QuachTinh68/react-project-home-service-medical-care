import React, { useEffect, useState } from "react";
import "../../css/invoices.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import DetailInvoice from "./DetailInvoice";

const INVOICES_INITIAL_VALUES = {
    id: "",
    staffId: "",
    userId: "",
    serviceId: "",
    diaChi: "",
    tongTien: "",
    status: "pending",
    created: "",
    creator: "",
};

const ValidateInvoicechema = Yup.object().shape({
    userId: Yup.string().required("Mã bệnh nhân không được để trống!!"),
    staffId: Yup.string().required("Mã nhân viên không được để trống!!"),
    diaChi: Yup.string().required("Địa chỉ không được để trống!!"),
    tongTien: Yup.string().required("Tổng hóa đơn không được để trống!!"),

});


function Invoices() {
    //gán data
    const [invoices, setInvoices] = useState([]);
    const [users, setUsers] = useState([]);
    const [services, setServices] = useState([]);

    //lưu data account đang đăng Nhập
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        Promise.all([
            axios.get("http://localhost:3001/invoices"),
            axios.get("http://localhost:3001/services"),
            axios.get("http://localhost:3001/users"),
        ])
            .then(([invoicesRes, servicesRes, usersRes]) => {
                setInvoices(invoicesRes.data);
                setServices(servicesRes.data);
                setUsers(usersRes.data);
            })
            .catch((err) => {
                console.error("Lỗi khi tải dữ liệu:", err);
            });
    }, []);
    //tạo state điều khiển
    const [mode, setMode] = useState("list"); // list | add | view | edit
    //generate tự động id
    const generateUniqueId = (invoices) => {
        let index = 1;
        let newId = "";
        do {
            const paddedIndex = index.toString().padStart(2, "0");
            newId = `HD${paddedIndex}`;
            index++;
        } while (invoices.some((mr) => mr.id === newId));
        return newId;
    };
    //lấy giá tự động
    const getServicePrice = (serviceId) => {
        const svc = services.find(s => s.id === serviceId);
        return svc ? svc.price : "---";
    };
    //gán biến để filter và search
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("");

    // Lọc dữ liệu theo tìm kiếm và bộ lọc
    const filteredInvoice = invoices.filter((inv) => {
        const lowerSearch = searchTerm.toLowerCase();

        const matchSearch =
            (inv.id?.toLowerCase().includes(lowerSearch) || false) ||
            (inv.staffId?.toLowerCase().includes(lowerSearch) || false) ||
            (inv.userId?.toLowerCase().includes(lowerSearch) || false);

        const matchStatus = filterStatus === "" || inv.status === filterStatus;

        const matchRole =
            user.role === "admin" ||
            (user.role === "medicalstaff" && inv.staffId === user.id) ||
            (user.role === "customer" && inv.userId === user.id);
        return matchSearch && matchStatus && matchRole;
    });

    //set page và số data phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Tính tổng số trang
    const totalPages = Math.ceil(filteredInvoice.length / itemsPerPage);

    // Cắt dữ liệu theo trang
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredInvoice.slice(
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
        initialValues: INVOICES_INITIAL_VALUES,
        onSubmit: async () => {
            await handleAddNewOrChangeInvoice(mode);
        },
        validationSchema: ValidateInvoicechema,
        validateOnChange: false,
    });

    //   Hàm validation khi nhấn lưu
    const handleAddNewOrChangeInvoice = async (action) => {
        const { id } = values;
        // validation form
        const isErrors = await validateForm();
        // Nếu có lỗi thì k làm gì
        if (Object.keys(isErrors).length > 0) {
            return;
        }

        // Nếu acction là add
        if (action === "add" && user.role === "admin") {
            const newId = generateUniqueId(invoices);
            const created = new Date().toISOString().slice(0, 10);

            const newInvoice = {
                ...values,
                id: newId,
                created,
                creator: user.id,
                status: values.status || "pending",
            };
            try {
                //thêm dịch vụ vào api
                axios.post("http://localhost:3001/invoices", newInvoice)
                setInvoices((prev) => [...prev, newInvoice]);
                alert("Thêm hóa đơn thành công!");
                setMode("list");
                resetForm();
            } catch (err) {
                console.error("Lỗi khi thêm hóa đơn:", err);
                alert("Lỗi thêm hóa đơn.");
            }
        }
    };

    //hàm hoàn Tiền
    const handleRefund = (invoice) => {
        const confirmed = window.confirm(`Bạn có chắc chắn muốn hoàn tiền cho hóa đơn ${invoice.id}?`);
        if (confirmed) {
            const updatedInvoice = {
                ...invoice,
                status: "refunded",
            };
            axios.put(`http://localhost:3001/invoices/${invoice.id}`, updatedInvoice)
                .then(() => {
                    setInvoices((prev) =>
                        prev.map((inv) => inv.id === invoice.id ? updatedInvoice : inv)
                    );
                    alert("Hoàn tiền thành công!");
                })
                .catch((err) => {
                    console.error("Lỗi khi hoàn tiền:", err);
                    alert("Hoàn tiền thất bại!");
                });
        }
    };
    //switch name status 
    const getStatusLabel = (status) => {
        switch (status) {
            case "pending": return "Đang xử lý";
            case "completed": return "Hoàn thành";
            case "refunded": return "Đã hoàn tiền";
            default: return "Đã hủy";
        }
    };
    //switch name thanh toán 
    const getThanhToanLabel = (thanhToan) => {
        switch (thanhToan) {
            case "cash": return "Tiền mặt";
            case "payment": return "Chuyển khoản";
            default: return "Tiền mặt";
        }
    };
    //hàm đóng form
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
                    <h2 className="title">Danh sách hóa đơn toàn hệ thống:</h2>
                    <div className="filter-group">
                        <input
                            id="searchInvoicesInput"
                            type="text"
                            placeholder="Tìm kiếm hóa đơn..."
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
                            <option value="completed">Hoạt động</option>
                            <option value="pending">Đang xử lý</option>
                            <option value="refunded">Đã hoàn tiền</option>
                            <option value="cancelled">Đã hủy</option>
                        </select>
                        {user.role === "admin" && (
                            <button className="btnAddInvoice" onClick={() => setMode("add")}>Thêm</button>
                        )}


                    </div>

                    <table className="table table-hover bg-white rounded shadow-sm">
                        <thead>
                            <tr>
                                <th>Mã hóa đơn</th>
                                <th>Mã nhân viên</th>
                                <th>Mã khách hàng</th>
                                <th>Mã dịch vụ</th>
                                <th>Tổng tiền</th>
                                <th>PTTH</th>
                                <th>Trạng thái</th>
                                <th>Ngày tạo</th>
                                {user.role !== "customer" && <th>Người tạo</th>}
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentItems.map((invoice, index) => (
                                <tr key={index} className="table-row">
                                    <td>{invoice.id}</td>
                                    <td>{invoice.staffId}</td>
                                    <td>{invoice.userId}</td>
                                    <td>{invoice.serviceId}</td>
                                    <td>{getServicePrice(invoice.serviceId).toLocaleString()} VND</td>
                                    <td>{getThanhToanLabel(invoice.thanhToan)}</td>
                                    <td>{getStatusLabel(invoice.status)}</td>
                                    <td>{invoice.created}</td>
                                    {user.role !== "customer" && <td>{invoice.creator}</td>}
                                    <td className="managerBtn">
                                        <button className="btn btnView" onClick={() => { setValues(invoice); setMode("view"); }}>Xem</button>
                                        {invoice.status !== "refunded" && user.role === "admin" && (
                                            <button className="btn btn-delete" onClick={() => handleRefund(invoice)} >
                                                Hoàn tiền
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}
            {mode !== "list" && (
                <DetailInvoice
                    methods={methods}
                    values={values}
                    errors={errors}
                    mode={mode}
                    handleClosedForm={handleClosedForm}
                    handleAddNewOrChangeInvoice={handleAddNewOrChangeInvoice}
                    serviceOptions={services}
                    userOptions={users}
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

export default Invoices;
