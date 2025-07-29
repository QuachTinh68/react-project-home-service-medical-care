import React from "react";

const data = [
    { ten: "Nguyễn Văn A", email: "a@gmail.com", vaiTro: "Khách hàng", trangThai: "Hoạt động" },
    { ten: "Trần Thị B", email: "b@gmail.com", vaiTro: "Bác sĩ", trangThai: "Chờ duyệt" },
    { ten: "Lê Văn C", email: "c@gmail.com", vaiTro: "Khách hàng", trangThai: "Hoạt động" },
    { ten: "Phạm Thị D", email: "d@gmail.com", vaiTro: "Bác sĩ", trangThai: "Khóa" },
    { ten: "Vũ Thị E", email: "e@gmail.com", vaiTro: "Khách hàng", trangThai: "Hoạt động" },
];

const BangNguoiDungMoi = () => (
    <div className="card shadow-sm mb-4">
        <div className="card-body">
            <h5 className="card-title mb-3">Người dùng mới</h5>
            <div className="table-responsive">
                <table className="table table-striped align-middle">
                    <thead>
                        <tr>
                            <th>Họ tên</th>
                            <th>Email</th>
                            <th>Vai trò</th>
                            <th>Trạng thái</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, idx) => (
                            <tr key={idx}>
                                <td>{row.ten}</td>
                                <td>{row.email}</td>
                                <td>{row.vaiTro}</td>
                                <td>
                                    <span className={`badge ${row.trangThai === 'Hoạt động' ? 'bg-success' : row.trangThai === 'Chờ duyệt' ? 'bg-warning text-dark' : 'bg-secondary'}`}>{row.trangThai}</span>
                                </td>
                                <td>
                                    <button className="btn btn-sm btn-outline-primary me-1">Xem</button>
                                    <button className="btn btn-sm btn-outline-danger">Xóa</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

export default BangNguoiDungMoi; 