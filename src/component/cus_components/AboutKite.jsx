import React from "react";
import img1 from "../../assets/Aboutkite/image.png";
import img2 from "../../assets/Aboutkite/banner-bs.jpg";
import img3 from "../../assets/Aboutkite/dich-vu-y-te-tai-nha-tien-loi-3.jpeg";
import "../../css/Landingpage.css";
function AboutKite() {
    return (
        <div class="info-section">
            <div className="section-header">
                <h2>Giới thiệu doanh nghiệp:</h2>
            </div>
            <div className="about-kite-infor">
                <div className="info-text">
                    <h3>Về chúng tôi:</h3>
                    <p>Sứ mạng đem đến một sức khỏe tốt, nhanh chóng và thuận lợi cho khách hàng sử dụng dịch vụ</p>
                </div>
                <img src={img1} className="imgAbout"
                    style={{ width: "300px", height: "200px", objectFit: "cover" }}
                    alt="logo" />
            </div>

            <div className="about-kite-infor">
                <div className="info-text">
                    <h3>Đội ngũ bác sĩ:</h3>
                    <p>Tận tâm, chuyên nghiệp, có kinh nghiệm lâu năm trong lĩnh vực y tế và chăm sóc sức khỏe</p>
                </div>
                <img src={img2} className="imgAbout"
                    style={{ width: "300px", height: "200px", objectFit: "cover" }}
                    alt="logo" />
            </div>
            <div className="about-kite-infor">
                <div className="info-text">
                    <h3>Chất lượng dịch vụ:</h3>
                    <p>Chất lượng cao, phục vụ tận tâm, đem đến trải nghiệm tốt nhất cho khách hàng</p>
                </div>
                <img src={img3} className="imgAbout"
                    style={{ width: "300px", height: "200px", objectFit: "cover" }}
                    alt="logo" />

            </div>
        </div>
    );
}
export default AboutKite;