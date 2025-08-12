import React, { useEffect, useState } from "react";
import "../../css/Landingpage.css"
import { Link } from "react-router-dom";
import axios from "axios";

function ServiceView() {
    const [services, setServices] = useState([]);
    const icons = [
        "fa-solid fa-user-doctor",
        "fa-solid fa-building",
        "fa-solid fa-wheelchair-move",
        "fa-solid fa-hand-holding-droplet",
        "fa-solid fa-syringe",
        "fa-solid fa-vials",
        "fa-solid fa-heart-circle-exclamation",
        "fa-solid fa-people-roof"
    ];

    useEffect(() => {
        axios.get("http://localhost:3001/services")
            .then(res => {
                const serviceData = res.data
                    .slice(0, 8)
                    .map(svc => ({
                        name: svc.name,
                        description: svc.description
                    }));
                setServices(serviceData);
            })
            .catch(err => console.error(err));
    }, []);
    return (
        <section className="services-section">
            <div className="section-header">
                <h2>Dịch vụ nổi bật:</h2>
                <Link to="/" className="viewMore">Xem toàn bộ <i className="fa-solid fa-arrow-right"></i></Link>
            </div>
            <div className="services-list">
                {services.map((svc, index) => (
                    <div key={index} className="service-card">
                        <div className="service-icon">
                            <i className={icons[index % icons.length]}></i>
                        </div>
                        <h3>{svc.name}</h3>
                        <p>{svc.description}</p>
                        <Link to="/" className="viewMore">
                            Xem chi tiết <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default ServiceView;