import React from "react";

const data = [
    { stt: 1, ten: "Khám tổng quát", soLuot: 120, gia: 500000, chuyenKhoa: "Nội tổng quát", trangThai: "Đang hoạt động" },
    { stt: 2, ten: "Khám nhi", soLuot: 110, gia: 400000, chuyenKhoa: "Nhi", trangThai: "Đang hoạt động" },
    { stt: 3, ten: "Khám sản", soLuot: 90, gia: 600000, chuyenKhoa: "Sản", trangThai: "Tạm ngưng" },
    { stt: 4, ten: "Xét nghiệm máu", soLuot: 80, gia: 300000, chuyenKhoa: "Y học gia đình", trangThai: "Đang hoạt động" },
    { stt: 5, ten: "Tư vấn dinh dưỡng", soLuot: 70, gia: 350000, chuyenKhoa: "Khác", trangThai: "Đang hoạt động" },
];

const BangTopDichVu = () => (
    <div className="card shadow-sm mb-4">
        <div className="card-body">
            <h5 className="card-title mb-3">Top 5 dịch vụ được đặt nhiều nhất</h5>
            <div className="table-responsive">
                <table className="table table-striped align-middle">
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Tên dịch vụ</th>
                            <th>Số lượt đặt</th>
                            <th>Giá</th>
                            <th>Chuyên khoa</th>
                            <th>Trạng thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map(row => (
                            <tr key={row.stt}>
                                <td>{row.stt}</td>
                                <td>{row.ten}</td>
                                <td>{row.soLuot}</td>
                                <td>{row.gia.toLocaleString()}đ</td>
                                <td>{row.chuyenKhoa}</td>
                                <td>
                                    <span className={`badge ${row.trangThai === 'Đang hoạt động' ? 'bg-success' : 'bg-secondary'}`}>{row.trangThai}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

export default BangTopDichVu; 