import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const RejectBookingForm = ({ onSubmit, onCancel }) => {
    const formik = useFormik({
        initialValues: {
            reason: ''
        },
        validationSchema: Yup.object({
            reason: Yup.string().required('Vui lòng nhập lý do từ chối:')
        }),
        onSubmit: (values) => {
            onSubmit(values.reason);
        }
    });

    return (
        <form onSubmit={formik.handleSubmit}>
            <div className="form-group">
                <textarea
                    className="form-control"
                    rows="4"
                    name="reason"
                    placeholder="Nhập lý do từ chối..."
                    onChange={formik.handleChange}
                    value={formik.values.reason}
                />
                {formik.errors.reason && formik.touched.reason && (
                    <div className="text-danger">{formik.errors.reason}</div>
                )}
            </div>
            <div className="mt-3 text-right">
                <button type="submit" className="btn btn-danger mr-2">Xác nhận</button>
                <button type="button" className="btn btn-secondary" onClick={onCancel}>Hủy</button>
            </div>
        </form>
    );
};

export default RejectBookingForm;
