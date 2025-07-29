import React from "react";

const TheThongKeNhanh = () => (
    <div className="row g-3 mb-4">
        <div className="col-md-4 col-12">
            <div className="card text-center shadow-sm border-0">
                <div className="card-body">
                    <div className="display-4 mb-2 text-primary"><i className="bi bi-people-fill"></i></div>
                    <div className="h2 fw-bold">1,234</div>
                    <div className="text-muted">Người dùng</div>
                </div>
            </div>
        </div>
        <div className="col-md-4 col-12">
            <div className="card text-center shadow-sm border-0">
                <div className="card-body">
                    <div className="display-4 mb-2 text-success"><i className="bi bi-calendar-check"></i></div>
                    <div className="h2 fw-bold">567</div>
                    <div className="text-muted">Lịch đặt</div>
                </div>
            </div>
        </div>
        <div className="col-md-4 col-12">
            <div className="card text-center shadow-sm border-0">
                <div className="card-body">
                    <div className="display-4 mb-2 text-warning"><i className="bi bi-cash-coin"></i></div>
                    <div className="h2 fw-bold">120,000,000đ</div>
                    <div className="text-muted">Doanh thu</div>
                </div>
            </div>
        </div>
    </div>
);

export default TheThongKeNhanh; 