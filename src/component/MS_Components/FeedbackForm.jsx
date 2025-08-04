import React, { useState } from "react";

function FeedbackForm({ invoice, onClose, services, feedback = null, isViewOnly = false }) {
    const [note, setNote] = useState(feedback ? feedback.note : "");
    const getStatusLabel = (status) => {
        switch (status) {
            case "pending": return "Đang xử lý";
            case "completed": return "Hoàn thành";
            case "refunded": return "Đã hoàn tiền";
            default: return "Đã hủy";
        }
    };
    //generate tự động id
    const generateUniqueId = (feedback) => {
        let index = 1;
        let newId = "";
        do {
            const paddedIndex = index.toString().padStart(2, "0");
            newId = `FB${paddedIndex}`;
            index++;
        } while (feedback.some((f) => f.id === newId));
        return newId;
    };
    const handleSubmit = () => {
        const newId = generateUniqueId([]);
        const feedback = {
            id: newId,
            invoiceId: invoice.id,
            staffId: invoice.staffId,
            userId: invoice.userId,
            note,
            created: new Date().toISOString(),
        };

        fetch("http://localhost:3001/feedbacks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(feedback),
        })
            .then(() => {
                alert("Phản hồi đã được gửi!");
                onClose();
            })
            .catch(err => {
                console.error("Lỗi phản hồi:", err);
                alert("Gửi phản hồi thất bại!");
            });
    };

    // Tính tổng tiền từ serviceId
    const selectedService = services.find(s => s.id === invoice.serviceId);
    const total = selectedService ? selectedService.price : 0;

    return (
        <div className="feedback-form">
            <h3>{isViewOnly ? "Xem phản hồi" : "Phản hồi dịch vụ"}</h3>
            <div className="in4"><strong>Mã HĐ:</strong> {invoice.id}</div>
            <div className="in4"><strong>Khách hàng:</strong> {invoice.userId}</div>
            <div className="in4"><strong>Dịch vụ:</strong> {invoice.serviceId}</div>
            <div className="in4"><strong>Tổng tiền:</strong> {total.toLocaleString("vi-VN")} đ</div>
            <div className="in4"><strong>Trạng thái:</strong> {getStatusLabel(invoice.status)}</div>
            <div className="in4">
                <strong>Phản hồi dịch vụ:</strong>
                <textarea
                    placeholder="Ghi chú sau khi thực hiện dịch vụ..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    disabled={isViewOnly}
                ></textarea>
            </div>

            <div className="feedback-actions">
                {!isViewOnly && <button onClick={handleSubmit}>Gửi phản hồi</button>}
                <button onClick={onClose}>{isViewOnly ? "Đóng" : "Hoàn tác"}</button>
            </div>
        </div>
    );
}

export default FeedbackForm;
