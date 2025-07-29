import React from "react";
import './dashboard_css/bang-gan-day.css';

const BangGanDay = ({ nguoiDungMoi, lichHenSapToi, dichVuMoi }) => (
    <div className="row g-3 mb-4">
        {/* Người dùng mới */}
        <div className="col-md-4">
            <div className="card h-100 shadow-sm bang-gan-day-card">
                <div className="card-body">
                    <div className="bang-gan-day-header">
                        <span className="bang-gan-day-icon">👤</span>
                        <h5 className="bang-gan-day-title mb-0">Người dùng mới</h5>
                    </div>
                    <ul className="bang-gan-day-list">
                        {nguoiDungMoi.map((u) => (
                            <li className="bang-gan-day-item" key={u.id}>
                                <div className="bang-gan-day-main">{u.name}</div>
                                <div className="bang-gan-day-sub">{u.email}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
        {/* Lịch hẹn sắp tới */}
        <div className="col-md-4">
            <div className="card h-100 shadow-sm bang-gan-day-card">
                <div className="card-body">
                    <div className="bang-gan-day-header">
                        <span className="bang-gan-day-icon">🏠</span>
                        <h5 className="bang-gan-day-title mb-0">Lịch hẹn sắp tới</h5>
                    </div>
                    <ul className="bang-gan-day-list">
                        {lichHenSapToi.map((l) => (
                            <li className="bang-gan-day-item" key={l.id}>
                                <div className="bang-gan-day-main">{l.ngay}</div>
                                <div className="bang-gan-day-sub">{l.tenDichVu}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
        {/* Dịch vụ mới */}
        <div className="col-md-4">
            <div className="card h-100 shadow-sm bang-gan-day-card">
                <div className="card-body">
                    <div className="bang-gan-day-header">
                        <span className="bang-gan-day-icon">🧪</span>
                        <h5 className="bang-gan-day-title mb-0">Dịch vụ mới</h5>
                    </div>
                    <ul className="bang-gan-day-list">
                        {dichVuMoi.map((d) => (
                            <li className="bang-gan-day-item" key={d.id}>
                                <div className="bang-gan-day-main">{d.ten}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    </div>
);

export default BangGanDay; 