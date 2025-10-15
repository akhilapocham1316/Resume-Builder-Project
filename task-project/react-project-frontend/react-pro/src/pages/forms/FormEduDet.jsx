import React from 'react'
import Form from "react-bootstrap/Form";

const FormEduDet = ({ formik }) => {

    return (
        <>
            <div className="d-flex justify-content-space-between gap-2">
                <Form.Group className="mb-1" controlId="qualification">
                    <Form.Label>Qualification:</Form.Label>
                    <Form.Control
                        type="text"
                        name="qualification"
                        onChange={formik.handleChange}
                        value={formik.values.qualification}
                        placeholder="Enter Qualification"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.qualification && formik.errors.qualification ? (
                            <div className="text-danger">{formik.errors.qualification}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
                <Form.Group className="mb-1" controlId="university">
                    <Form.Label>University:</Form.Label>
                    <Form.Control
                        type="text"
                        name="university"
                        onChange={formik.handleChange}
                        value={formik.values.university}
                        placeholder="Enter University"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.university && formik.errors.university ? (
                            <div className="text-danger">{formik.errors.university}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
            </div>
            <div className="d-flex justify-content-space-between gap-2">
                <Form.Group className="mb-1" controlId="year">
                    <Form.Label>Year:</Form.Label>
                    <Form.Control
                        type="text"
                        name="year"
                        onChange={formik.handleChange}
                        value={formik.values.year}
                        placeholder="Enter Year"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.year && formik.errors.year ? (
                            <div className="text-danger">{formik.errors.year}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
                <Form.Group className="mb-1" controlId="gpa">
                    <Form.Label>Gpa:</Form.Label>
                    <Form.Control
                        type="text"
                        name="gpa"
                        onChange={formik.handleChange}
                        value={formik.values.gpa}
                        placeholder="Enter Gpa"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.gpa && formik.errors.gpa ? (
                            <div className="text-danger">{formik.errors.gpa}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-1" controlId="location">
                    <Form.Label>Location:</Form.Label>
                    <Form.Control
                        type="text"
                        name="location"
                        onChange={formik.handleChange}
                        value={formik.values.location}
                        placeholder="Enter Location"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.location && formik.errors.location ? (
                            <div className="text-danger">{formik.errors.location}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
            </div>

            <div className="d-flex justify-content-space-between gap-2">
                <Form.Group className="mb-1" controlId="qualification1">
                    <Form.Label>Qualification-1:</Form.Label>
                    <Form.Control
                        type="text"
                        name="qualification1"
                        onChange={formik.handleChange}
                        value={formik.values.qualification1}
                        placeholder="Enter Qualification1"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.qualification1 && formik.errors.qualification1 ? (
                            <div className="text-danger">{formik.errors.qualification1}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
                <Form.Group className="mb-1" controlId="university1">
                    <Form.Label>University-1:</Form.Label>
                    <Form.Control
                        type="text"
                        name="university1"
                        onChange={formik.handleChange}
                        value={formik.values.university1}
                        placeholder="Enter University-1"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.university1 && formik.errors.university1 ? (
                            <div className="text-danger">{formik.errors.university1}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
            </div>
            <div className="d-flex justify-content-space-between gap-2">
                <Form.Group className="mb-1" controlId="year1">
                    <Form.Label>Year-1:</Form.Label>
                    <Form.Control
                        type="text"
                        name="year1"
                        onChange={formik.handleChange}
                        value={formik.values.year1}
                        placeholder="Enter Year1"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.year1 && formik.errors.year1 ? (
                            <div className="text-danger">{formik.errors.year1}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
                <Form.Group className="mb-1" controlId="gpa1">
                    <Form.Label>Gpa-1:</Form.Label>
                    <Form.Control
                        type="text"
                        name="gpa1"
                        onChange={formik.handleChange}
                        value={formik.values.gpa1}
                        placeholder="Enter Gpa1"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.gpa1 && formik.errors.gpa1 ? (
                            <div className="text-danger">{formik.errors.gpa1}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
                <Form.Group className="mb-1" controlId="location1">
                    <Form.Label>Location-1:</Form.Label>
                    <Form.Control
                        type="text"
                        name="location1"
                        onChange={formik.handleChange}
                        value={formik.values.location1}
                        placeholder="Enter Location1"
                        onBlur={formik.handleBlur}
                    />
                    <Form.Text className="text-danger">
                        {formik.touched.location1 && formik.errors.location1 ? (
                            <div className="text-danger">{formik.errors.location1}</div>
                        ) : null}
                    </Form.Text>
                </Form.Group>
            </div>

        </>


    )
}

export default FormEduDet