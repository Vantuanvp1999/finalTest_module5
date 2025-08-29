import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Button } from "react-bootstrap";

// Schema validation với Yup
const SongSchema = Yup.object().shape({
  name: Yup.string().required("Tên bài hát bắt buộc"),
  singer: Yup.string()
    .required("Ca sĩ bắt buộc")
    .max(30, "Ca sĩ tối đa 30 ký tự"),
  composer: Yup.string()
    .required("Nhạc sĩ bắt buộc")
    .max(30, "Nhạc sĩ tối đa 30 ký tự"),
  duration: Yup.string()
    .required("Thời gian phát bắt buộc")
    .matches(/^([0-1][0-9]|2[0-3]):([0-5][0-9])$/, "Thời gian phải đúng định dạng hh:mm"),
});

export default function SongForm({ onAdd }) {
  return (
    <Formik
      initialValues={{
        name: "",
        singer: "",
        composer: "",
        duration: "",
      }}
      validationSchema={SongSchema}
      onSubmit={(values, { resetForm }) => {
        // Thêm likes mặc định và trạng thái Lưu trữ
        onAdd({ ...values, likes: 0, status: "Lưu trữ" });
        resetForm();
      }}
    >
      {({ handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label>Tên bài hát</label>
            <Field name="name" className="form-control" />
            <ErrorMessage name="name" component="div" className="text-danger" />
          </div>

          <div className="mb-2">
            <label>Ca sĩ</label>
            <Field name="singer" className="form-control" />
            <ErrorMessage name="singer" component="div" className="text-danger" />
          </div>

          <div className="mb-2">
            <label>Nhạc sĩ</label>
            <Field name="composer" className="form-control" />
            <ErrorMessage name="composer" component="div" className="text-danger" />
          </div>

          <div className="mb-2">
            <label>Thời gian phát (hh:mm)</label>
            <Field name="duration" className="form-control" />
            <ErrorMessage name="duration" component="div" className="text-danger" />
          </div>

          <Button type="submit">Thêm bài hát</Button>
        </Form>
      )}
    </Formik>
  );
}
