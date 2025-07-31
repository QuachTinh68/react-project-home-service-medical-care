import React, { useEffect, useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import RegisterForm from "./RegisterForm";
import { useNavigate } from "react-router-dom";
import { PHONE_REGEX } from "utils/constant";
import "../css/register.css"

const REGISTER_INITIAL_VALUES = {
    id: "",
    name: "",
    username: "",
    dob: "",
    phone: "",
    address: "",
    email: "",
    password: "",
};

const ValidateAccountSchema = Yup.object().shape({
    name: Yup.string().required("Họ và tên không được để trống!!"),
    username: Yup.string().required("Tên đăng nhập không được để trống!!"),
    email: Yup.string()
        .email("Email không đúng định dạng!!")
        .required("Email không được để trống!!"),
    phone: Yup.string()
        .required("Số điện thoại không được để trống!!")
        .matches(PHONE_REGEX, "Số điện thoại không đúng định dạng!!"),
    dob: Yup.string().required("Ngày tháng năm sinh không được để trống"),
    address: Yup.string().required("Địa chỉ liên lạc không được để trống"),
    password: Yup.string()
        .min(6, "Mật khẩu ít nhất 6 ký tự")
        .required("Vui lòng nhập mật khẩu"),
});

function Register() {
    const [existingUsers, setExistingUsers] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get("http://localhost:3001/users")
            .then((res) => setExistingUsers(res.data))
            .catch((err) => console.error("Lỗi tải users:", err));
    }, []);

    const generateUniqueUserId = () => {
        let index = 1;
        let newId = "";
        do {
            const padded = index.toString().padStart(2, "0");
            newId = `USER${padded}`;
            index++;
        } while (existingUsers.some((u) => u.id === newId));
        return newId;
    };

    const formik = useFormik({
        initialValues: REGISTER_INITIAL_VALUES,
        validationSchema: ValidateAccountSchema,
        validateOnChange: false,
        onSubmit: async (values) => {
            const created = new Date().toISOString().slice(0, 10);
            const timeNow = new Date().toLocaleString("vi-VN", {
                hour12: false,
            });

            const newAccount = {
                ...values,
                id: generateUniqueUserId(),
                role: "customer",
                status: "active",
                created,
                history: [
                    {
                        time: timeNow,
                        action: "Tạo tài khoản",
                    },
                ],
            };

            try {
                await axios.post("http://localhost:3001/users", newAccount);
                alert("Đăng ký thành công!");
                navigate("/Login");
            } catch (err) {
                console.error("Lỗi đăng ký:", err);
                alert("Đăng ký thất bại!");
            }
        },
    });

    useEffect(() => {
        if (existingUsers.length > 0 && !formik.values.id) {
            const newId = generateUniqueUserId();
            formik.setFieldValue("id", newId);
        }
    }, [existingUsers]);

    return (
        <div className="container-register">
            <RegisterForm formik={formik} errors={formik.errors} />
        </div>
    );
}

export default Register;
