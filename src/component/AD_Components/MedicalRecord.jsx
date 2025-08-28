import React, { useEffect, useState } from "react";
import "../../css/medicalrecord.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import DetailMR from "./DetailMR";

const MR_INITIAL_VALUES = {
    id: "",
    userId: "",
    userName: "",
    tienSuBenh: "",
    nhomMau: "",
    created: "",
    creator: "",
    lanCapNhatGanNhat: [],
};

const ValidateMRchema = Yup.object().shape({
    userId: Yup.string().required("Mã bệnh nhân không được để trống!!"),
    tienSuBenh: Yup.string().required("Tiền sử bệnh không được để trống!!"),
    nhomMau: Yup.string().required("Nhóm máu không được để trống!!"),

});


function MedicalRecord() {
    //gán data
    const [MedicalRecord, setMedicalRecord] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    //lưu data account đang đăng Nhập
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        Promise.all([
            axios.get("http://localhost:3001/medicalRecords"),
            axios.get("http://localhost:3001/users"),
        ])
            .then(([MedicalRecordRes, usersRes]) => {
                setMedicalRecord(MedicalRecordRes.data);
                setUsers(usersRes.data);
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
    const generateUniqueId = (MedicalRecord) => {
        let index = 1;
        let newId = "";
        do {
            const paddedIndex = index.toString().padStart(2, "0");
            newId = `HS${paddedIndex}`;
            index++;
        } while (MedicalRecord.some((mr) => mr.id === newId));
        return newId;
    };
    //lấy tên user
    const getUserName = (userId) => {
        const userFromAPI = users.find(u => u.id === userId);
        if (userFromAPI) return userFromAPI.name;

        // fallback nếu userId chính là người đang login
        if (user && user.id === userId) return user.name;

        return "Không rõ";
    };
    //gán biến để filter và search
    const [searchTerm, setSearchTerm] = useState("");

    // Lọc dữ liệu theo tìm kiếm và bộ lọc
    const filteredMR = MedicalRecord.filter((mr) => {
        if (user.role === "customer" && mr.userId !== user.id) return false;

        const lowerSearch = searchTerm.toLowerCase();

        const matchSearch =
            (mr.id?.toLowerCase().includes(lowerSearch) || false) ||
            (mr.userId?.toLowerCase().includes(lowerSearch) || false) ||
            (getUserName(mr.userId)?.toLowerCase().includes(lowerSearch) || false);

        return matchSearch;
    });

    //set page và số data phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Tính tổng số trang
    const totalPages = Math.ceil(filteredMR.length / itemsPerPage);

    // Cắt dữ liệu theo trang
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredMR.slice(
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
        initialValues: MR_INITIAL_VALUES,
        onSubmit: async () => {
            await handleAddNewOrChangeMR(mode);
        },
        validationSchema: ValidateMRchema,
        validateOnChange: false,
    });

    //   Hàm validation khi nhấn lưu
    const handleAddNewOrChangeMR = async (action) => {
        const { id } = values;
        // validation form
        const isErrors = await validateForm();
        // Nếu có lỗi thì k làm gì
        if (Object.keys(isErrors).length > 0) {
            return;
        }

        const now = new Date();
        const addMR = {
            time: now.toLocaleTimeString("vi-VN") + " " + now.toLocaleDateString("vi-VN"),
            action: action === "add" && "Tạo hồ sơ bệnh án",
        };
        // Nếu acction là add
        if (action === "add" && user.role === "customer") {

            const alreadyExists = MedicalRecord.some(mr => mr.userId === user.id);
            if (alreadyExists) {
                alert("Bạn đã có hồ sơ bệnh án. Không thể tạo thêm.");
                return;
            }
            const newId = generateUniqueId(MedicalRecord);
            const created = new Date().toISOString().slice(0, 10);

            const newMR = {
                ...values,
                id: newId,
                userName: getUserName(user.id),
                created,
                creator: user.id,
                userId: user.id,
                lanCapNhatGanNhat: [addMR],
            };
            try {
                //thêm dịch vụ vào api
                axios.post("http://localhost:3001/medicalRecords", newMR)
                setMedicalRecord((prev) => [...prev, newMR]);
                alert("Thêm hồ sơ thành công!");
                setMode("list");
                resetForm();
            } catch (err) {
                console.error("Lỗi khi thêm hồ sơ:", err);
                alert("Lỗi thêm hồ sơ.");
            }
        }
        else if (action === "edit" && user.role === "medicalstaff") {
            const now = new Date();
            const newNote = values.note || "";

            const updateMR = {
                time: now.toLocaleTimeString("vi-VN") + " " + now.toLocaleDateString("vi-VN"),
                action: newNote,
            }
            const updatedRecord = {
                ...values,
                lanCapNhatGanNhat: [...values.lanCapNhatGanNhat, updateMR],
            };

            delete updatedRecord.note;

            try {
                await axios.put(`http://localhost:3001/medicalRecords/${values.id}`, updatedRecord);
                setMedicalRecord((prev) =>
                    prev.map((r) => (r.id === values.id ? updatedRecord : r))
                );
                alert("Cập nhật hồ sơ thành công!");
                setMode("list");
                resetForm();
            } catch (err) {
                console.error("Lỗi khi cập nhật:", err);
                alert("Cập nhật hồ sơ thất bại!");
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
                    <h2 className="title">Danh sách hồ sơ bệnh án toàn hệ thống:</h2>
                    <div className="filter-group">
                        <input
                            id="searchMedicalRecordInput"
                            type="text"
                            placeholder="Tìm kiếm hồ sơ..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                        {user.role === "customer" && !MedicalRecord.some(mr => mr.userId === user.id) && (
                            <button
                                className="btnAdd"
                                onClick={() => {
                                    setValues({
                                        ...MR_INITIAL_VALUES,
                                        userId: user.id,
                                        userName: user.name,      // gán sẵn tên bệnh nhân
                                        creator: user.id,
                                        created: new Date().toISOString().slice(0, 10),
                                        lanCapNhatGanNhat: [],
                                    });
                                    setMode("add");
                                }}
                            >
                                Thêm
                            </button>
                        )}
                    </div>

                    <table className="table table-hover bg-white rounded shadow-sm">
                        <thead>
                            <tr>
                                <th>Mã hồ sơ</th>
                                <th>Mã bệnh nhân</th>
                                <th>Tên bệnh nhân</th>
                                <th>Nhóm máu</th>
                                <th>Tiền sử bệnh</th>
                                <th>Ngày tạo</th>
                                <th>Lần cập nhật gần nhất</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentItems.map((mr, index) => (
                                <tr key={index} className="table-row">
                                    <td>{mr.id}</td>
                                    <td>{mr.userId}</td>
                                    <td>{getUserName(mr.userId)}</td>
                                    <td>{mr.nhomMau}</td>
                                    <td>{mr.tienSuBenh}</td>
                                    <td>{mr.created}</td>
                                    <td>{Array.isArray(mr.lanCapNhatGanNhat) && mr.lanCapNhatGanNhat.length > 0
                                        ? mr.lanCapNhatGanNhat.at(-1).time
                                        : "---"}</td>
                                    <td className="managerBtn">
                                        <button className="btn btnView" onClick={() => { setValues(mr); setMode("view"); }}>Xem</button>
                                        {user.role === "medicalstaff" && (
                                            <button className="btn btn-edit" onClick={() => { setValues(mr); setMode("edit"); }}>Sửa</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}
            {mode !== "list" && (
                <DetailMR
                    methods={methods}
                    values={values}
                    errors={errors}
                    mode={mode}
                    role={user.role}
                    handleClosedForm={handleClosedForm}
                    handleAddNewOrChangeMR={handleAddNewOrChangeMR}
                    getUserName={getUserName}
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

export default MedicalRecord;
