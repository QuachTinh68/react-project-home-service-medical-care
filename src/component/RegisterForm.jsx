import React from "react";
import classNames from "classnames";
import { Link } from "react-router-dom";

const RegisterForm = ({ formik, errors }) => {
    return (
        <form onSubmit={formik.handleSubmit} className="register-form">
            <h2>Đăng ký tài khoản</h2>
            <div className="input-wrapper">
                <label htmlFor="username">Mã tài khoản:</label>
                <input
                    type="text"
                    id="username"
                    name="id"
                    placeholder="Tên đăng nhập ..."
                    value={formik.values.id}
                    disabled
                    className={classNames({ error: !!errors.id })}
                />
                {errors.id && <p className="error-message">{errors.id}</p>}
            </div>
            <div className="input-wrapper">
                <label htmlFor="fullname">Họ và tên:</label>
                <input
                    type="text"
                    id="fullname"
                    name="name"
                    placeholder="Họ và tên..."
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.name })}
                />
                {errors.name && <p className="error-message">{errors.name}</p>}
            </div>

            <div className="date-phone">
                <label htmlFor="birth">Ngày sinh:</label>
                <label className="phone" htmlFor="phone">Số điện thoại:</label>
            </div>

            <div className="date-phone-input">
                <input
                    type="date"
                    id="birth"
                    name="dob"
                    value={formik.values.dob}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.dob })}
                />
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="0xxxxxxxxx"
                    pattern="0[0-9]{9}"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.phone })}
                />
            </div>
            {(errors.dob || errors.phone) && (
                <div className="error-message">
                    {errors.dob && <div>{errors.dob}</div>}
                    {errors.phone && <div>{errors.phone}</div>}
                </div>
            )}

            <div className="input-wrapper">
                <label htmlFor="address">Địa chỉ hiện tại:</label>
                <input
                    type="text"
                    id="address"
                    name="address"
                    placeholder="Địa chỉ ..."
                    value={formik.values.address}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.address })}
                />
                {errors.address && <p className="error-message">{errors.address}</p>}
            </div>

            <div className="input-wrapper">
                <label htmlFor="username">Tên đăng nhập:</label>
                <input
                    type="text"
                    id="username"
                    name="id"
                    placeholder="Tên đăng nhập ..."
                    value={formik.values.id}
                    onChange={formik.handleChange}
                    disabled
                    className={classNames({ error: !!errors.id })}
                />
                {errors.id && <p className="error-message">{errors.id}</p>}
            </div>

            <div className="input-wrapper">
                <label htmlFor="password">Mật khẩu:</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="Mật khẩu ..."
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.password })}
                />
                {errors.password && <p className="error-message">{errors.password}</p>}
            </div>

            <div className="input-wrapper">
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="abc@gmail.com ..."
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.email })}
                />
                {errors.email && <p className="error-message">{errors.email}</p>}
            </div>

            <div className="login">
                <Link to="/Login">Đã có tài khoản?</Link>
            </div>

            <button type="submit">Đăng ký</button>
        </form>
    );
};

export default RegisterForm;
