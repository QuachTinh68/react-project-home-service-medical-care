import React, { useState } from 'react';
import { FaMapMarkerAlt, FaSearch, FaStethoscope } from 'react-icons/fa';
import doctorImage from '../../../assets/useful_img/alt-hoc-y-.jpg';
import './Banner.css';

const Banner = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [location, setLocation] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Searching for:', searchQuery, 'in location:', location);
        // Handle search logic here
    };

    return (
        <section className="banner">
            <div className="banner__container">
                <div className="banner__content">
                    <div className="banner__welcome-section">
                        <p className="banner__welcome">Welcome To Medical Service At Home</p>
                        <div className="banner__welcome-line"></div>
                    </div>

                    <h1 className="banner__title">
                        Tìm Kiếm Bác Sĩ <span className="banner__title-highlight">Gần Nhất</span>
                    </h1>

                    <div className="banner__search-label">
                        <FaStethoscope className="banner__search-label-icon" />
                        <span>Search by specialty or location</span>
                    </div>

                    <form onSubmit={handleSearch} className="banner__search-form">


                        <div className="banner__location-input-wrapper">
                            <input
                                type="text"
                                placeholder="Nhập vị trí của bạn"
                                className="banner__location-input"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                            <FaMapMarkerAlt className="banner__location-icon" />
                        </div>

                        <button type="submit" className="banner__find-button">
                            <FaSearch className="banner__search-icon" />
                            Tìm Ngay
                        </button>
                    </form>
                </div>

                <div className="banner__image-wrapper">
                    <div className="banner__image-container">
                        <img
                            src={doctorImage}
                            alt="Professional medical team providing healthcare services"
                            className="banner__image"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner; 