import React from "react";
import TheThongKeNhanh from "./TheThongKeNhanh";
import BieuDoTongQuan from "./BieuDoTongQuan";
import BangTopDichVu from "./BangTopDichVu";
import BangNguoiDungMoi from "./BangNguoiDungMoi";


const Dashboard = () => (
    <div className="container py-4">
        <TheThongKeNhanh />
        <BieuDoTongQuan />
        <div className="row g-3">
            <div className="col-md-7">
                <BangTopDichVu />
            </div>
            <div className="col-md-5">
                <BangNguoiDungMoi />
            </div>
        </div>
    </div>
);

export default Dashboard;
