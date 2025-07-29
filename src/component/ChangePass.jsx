import React, { useEffect, useState } from "react";
import axios from "axios";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import ChangePassForm from "./ChangePassForm";
import "../css/changepass.css"



const PASS_INITIAL_VALUES = {
    oldpassword: "",
    newpassword: "",
    confirmpassword: "",
};

const validationPassSchema = Yup.object().shape({
    oldpassword: Yup.string().required("Vui lòng nhập mật khẩu hiện tại"),
    newpassword: Yup.string()
        .min(6, "Mật khẩu phải từ 6 ký tự")
        .required("Vui lòng nhập mật khẩu mới"),
    confirmpassword: Yup.string()
        .oneOf([Yup.ref('newpassword'), null], "Mật khẩu xác nhận không khớp")
        .required("Vui lòng xác nhận mật khẩu mới"),
});

function ChangePass() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    useEffect(() => {
        if (currentUser?.id) {
            axios.get(`http://localhost:3001/users/${currentUser.id}`)
                .then((res) => setUser(res.data))
                .catch((err) => console.error("Lỗi lấy thông tin user:", err));
        }
    }, [currentUser]);

    const formik = useFormik({
        initialValues: PASS_INITIAL_VALUES,
        validationSchema: validationPassSchema,
        validateOnChange: false,
        onSubmit: async (values) => {
            console.log("submit", values);
            const timeNow = new Date().toLocaleString("vi-VN", {
                hour12: false,
            });
            if (!user) {
                alert("Không tìm thấy người dùng!");
                return;
            }

            if (user.password !== values.oldpassword) {
                alert("Mật khẩu hiện tại không đúng!");
                return;
            }


            const updatePass = {
                ...user,
                password: values.newpassword,
                history: [
                    ...(user.history || []),
                    {
                        time: timeNow,
                        action: "Đổi mật khẩu",
                    },
                ],
            };

            try {
                await axios.put(`http://localhost:3001/users/${user.id}`, updatePass);
                alert("Đổi mật khẩu thành công!");
                navigate("/Account")
            } catch (err) {
                console.error("Lỗi đổi mật khẩu:", err);
                alert("Đổi mật khẩu thất bại!");
            }
        },
    });
    return <ChangePassForm formik={formik} errors={formik.errors} />;
}

export default ChangePass;