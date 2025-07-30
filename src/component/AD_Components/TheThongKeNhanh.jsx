import React from "react";
import '../../css/bangtongquan.css';


const TheThongKeNhanh = () => (
    <div className="dashboard-container">
        <div className="content-tag">
            <div className="card-body">
                <div className="icon"><i class="fa-solid fa-user fa-lg"></i></div>
                <div className="number-dash">1,234</div>
                <div className="text-muted">Người dùng</div>
            </div>
        </div>
        <div className="content-tag">
            <div className="card-body">
                <div className="icon"><i class="fa-solid fa-money-bill fa-lg"></i></div>
                <div className="number-dash">120,000,000đ</div>
                <div className="text-muted">Doanh thu</div>
            </div>
        </div>
        <div className="content-tag">
            <div className="card-body">
                <div className="icon"><i class="fa-solid fa-calendar fa-lg"></i></div>
                <div className="number-dash">567</div>
                <div className="text-muted">Lịch đặt</div>
            </div>
        </div>
    </div>
);

export default TheThongKeNhanh; 