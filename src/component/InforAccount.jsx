import React, { useEffect, useState } from "react";
import "../css/infor.css";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { PHONE_REGEX } from "utils/constant";
import axios from "axios";
import InforAccountForm from "./InforAccountForm";

const INFORUSER_INITIAL_VALUES = {
    id: "",
    name: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    role: "",
    status: "active",
    password: "",
    created: "",
    history: [],
};

const ValidateInforSchema = Yup.object().shape({
    name: Yup.string().required("Họ và tên không được để trống!!"),
    email: Yup.string()
        .email("Email không đúng định dạng!!")
        .required("Email không được để trống!!"),
    phone: Yup.string()
        .required("Số điện thoại không được để trống!!")
        .matches(PHONE_REGEX, "Số điện thoại không đúng định dạng!!"),
    dob: Yup.string().required("Ngày tháng năm sinh không được để trống"),
    address: Yup.string().required("Địa chỉ liên lạc không được để trống"),
});

function InforAccount() {
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const navigate = useNavigate();
    // const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    useEffect(() => {
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        if (currentUser?.id) {
            axios.get(`http://localhost:3001/users/${currentUser.id}`)
                .then((res) => {
                    setUser(res.data);
                    formik.setValues(res.data);
                })
                .catch((err) => {
                    console.error("Lỗi lấy thông tin user:", err);
                });
        }
    }, []);
    const formik = useFormik({
        initialValues: INFORUSER_INITIAL_VALUES,
        validationSchema: ValidateInforSchema,
        enableReinitialize: true,
        validateOnChange: false,
        onSubmit: async (values) => {
            console.log("submit", values);
            const timeNow = new Date().toLocaleString("vi-VN", {
                hour12: false,
            });

            const updateUser = {
                ...values,
                history: [
                    ...(user.history || []),
                    {
                        time: timeNow,
                        action: "Cập nhật tài khoản",
                    },
                ],
            };

            try {
                await axios.put(`http://localhost:3001/users/${user.id}`, updateUser);
                setUser(updateUser);
                setIsEditing(false);
                alert("Cập nhật thành công!");
                navigate("/Account")
            } catch (err) {
                console.error("Lỗi cập nhật:", err);
                alert("Cập nhật thất bại!");
            }
        },
    });

    return (
        <InforAccountForm
            values={formik.values}
            errors={formik.errors}
            handleChange={formik.handleChange}
            handleSave={formik.handleSubmit}
            handleCancelEdit={() => {
                formik.setValues(user); // reset về user cũ
                setIsEditing(false);
            }}
            handleStartEdit={() => setIsEditing(true)}
            isEditing={isEditing}
        />
    );
};

export default InforAccount;
