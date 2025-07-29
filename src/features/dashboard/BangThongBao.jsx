import React from "react";

const BangThongBao = ({ thongBao }) => (
    <div className="mt-3">
        {thongBao.map((tb, idx) => (
            <div
                className={`alert ${tb.loai === 'canh-bao' ? 'alert-warning' : tb.loai === 'nhac-nho' ? 'alert-info' : 'alert-primary'} d-flex align-items-center mb-2`}
                key={idx}
                role="alert"
                style={{ fontSize: '1rem' }}
            >
                {tb.noiDung}
            </div>
        ))}
    </div>
);

export default BangThongBao; 