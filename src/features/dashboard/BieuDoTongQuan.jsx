import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

const dataLine = [
    { day: "T2", value: 30 },
    { day: "T3", value: 45 },
    { day: "T4", value: 50 },
    { day: "T5", value: 40 },
    { day: "T6", value: 60 },
    { day: "T7", value: 38 },
    { day: "CN", value: 20 },
];
const dataPie = [
    { name: "Nội tổng quát", value: 40 },
    { name: "Nhi", value: 25 },
    { name: "Sản", value: 15 },
    { name: "Y học gia đình", value: 10 },
    { name: "Khác", value: 10 },
];
const dataBar = [
    { week: "Tuần 1", DoanhThu: 200000 },
    { week: "Tuần 2", DoanhThu: 300000 },
    { week: "Tuần 3", DoanhThu: 400000 },
    { week: "Tuần 4", DoanhThu: 300000 },
];

const BieuDoTongQuan = () => (
    <div className="row g-3 mb-4">
        <div className="col-md-4">
            <div className="card h-100 shadow-sm">
                <div className="card-body">
                    <h5 className="card-title">Lượt khám trong tuần</h5>
                    <ResponsiveContainer width="100%" height={180}>
                        <LineChart data={dataLine}>
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="value" stroke="#0088FE" strokeWidth={3} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
        <div className="col-md-4">
            <div className="card h-100 shadow-sm">
                <div className="card-body">
                    <h5 className="card-title">Tỷ lệ bác sĩ theo chuyên khoa</h5>
                    <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                            <Pie data={dataPie} dataKey="Tỷ lệ" nameKey="name" cx="50%" cy="50%" outerRadius={60} label>
                                {dataPie.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
        <div className="col-md-4">
            <div className="card h-100 shadow-sm">
                <div className="card-body">
                    <h5 className="card-title">Doanh thu theo tuần</h5>
                    <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={dataBar}>
                            <XAxis dataKey="week" />
                            <YAxis />
                            <Tooltip formatter={v => v.toLocaleString() + 'đ'} />
                            <Bar dataKey="DoanhThu" fill="#FFBB28" />
                            <Legend />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </div>
);

export default BieuDoTongQuan; 