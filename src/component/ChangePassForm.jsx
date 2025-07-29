import React from "react";
import classNames from "classnames";
import { Link } from "react-router-dom";

const ChangePassForm = ({ formik, errors }) => {
    return (
        <form onSubmit={formik.handleSubmit} className="change-pass-form">
            <h2>Đổi Mật Khẩu</h2>
            <div className="input-wrapper">
                <label htmlFor="oldpassword">Mật khẩu hiện tại:</label>
                <input
                    type="password"
                    id="oldpassword"
                    name="oldpassword"
                    placeholder="Mật khẩu hiện tại..."
                    value={formik.values.oldpassword}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.oldpassword })}
                />
                {errors.oldpassword && <p className="error-message">{errors.oldpassword}</p>}
            </div>

            <div className="input-wrapper">
                <label htmlFor="newpassword">Mật khẩu mới:</label>
                <input
                    type="password"
                    id="newpassword"
                    name="newpassword"
                    placeholder="Mật khẩu mới..."
                    value={formik.values.newpassword}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.newpassword })}
                />
                {errors.newpassword && <p className="error-message">{errors.newpassword}</p>}
            </div>

            <div className="input-wrapper">
                <label htmlFor="confirmpassword">Xác nhận mật khẩu mới:</label>
                <input
                    type="password"
                    id="confirmpassword"
                    name="confirmpassword"
                    placeholder="Xác nhận mật khẩu ..."
                    value={formik.values.confirmpassword}
                    onChange={formik.handleChange}
                    className={classNames({ error: !!errors.confirmpassword })}
                />
                {errors.confirmpassword && <p className="error-message">{errors.confirmpassword}</p>}
            </div>

            <div className="forgotpassword">
                <Link to="/Login">Quên mật khẩu hiện tại?</Link>
            </div>

            <button className="btn btnChangePass" type="submit">Đổi mật khẩu</button>
        </form>
    );
};

export default ChangePassForm;
