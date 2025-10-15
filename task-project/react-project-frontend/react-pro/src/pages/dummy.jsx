// import React from 'react'

// consv>
//  // const validationSchema = [
//     //     Yup.object().shape({
//     //         image: Yup.string().required('Image is required'),
//     //         username: Yup.string()
//     //             .min(3, 'Must be 4 characters or more')
//     //             .max(150, 'Must be 30 characters or less')
//     //             .required('Username is required'),
//     //         role: Yup.string()
//     //             .min(3, 'Must be 8 characters or more')
//     //             .max(150, 'Must be 100 characters or less')
//     //             .required('Role is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         qualification: Yup.string().required('Qualification is required'),
//     //         year: Yup.string().required('Year is required'),
//     //         gpa: Yup.string().required('GPA is required'),
//     //         university: Yup.string().required('University is required'),
//     //         location: Yup.string().required('Location is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         experiences: Yup.string().required('Experiences is required'),
//     //         skillname: Yup.string().required('Skill name is required'),
//     //         proficiency: Yup.number().required('Proficiency is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         professionalDescription: Yup.string().required('Professional description is required'),
//     //         careerDescription: Yup.string().required('Career description is required'),
//     //         achievements: Yup.string().required('Achievements is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         email: Yup.string().email('Invalid email address').required('Email is required'),
//     //         number: Yup.number().required('Phone number is required'),
//     //         address: Yup.string().required('Address is required'),
//     //     }),
//     // ];
//  = () => {
//   return (
//     <div>
//          // const validationSchema = [
//     //     Yup.object().shape({
//     //         image: Yup.string().required('Image is required'),
//     //         username: Yup.string()
//     //             .min(3, 'Must be 4 characters or more')
//     //             .max(150, 'Must be 30 characters or less')
//     //             .required('Username is required'),
//     //         role: Yup.string()
//     //             .min(3, 'Must be 8 characters or more')
//     //             .max(150, 'Must be 100 characters or less')
//     //             .required('Role is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         qualification: Yup.string().required('Qualification is required'),
//     //         year: Yup.string().required('Year is required'),
//     //         gpa: Yup.string().required('GPA is required'),
//     //         university: Yup.string().required('University is required'),
//     //         location: Yup.string().required('Location is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         experiences: Yup.string().required('Experiences is required'),
//     //         skillname: Yup.string().required('Skill name is required'),
//     //         proficiency: Yup.number().required('Proficiency is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         professionalDescription: Yup.string().required('Professional description is required'),
//     //         careerDescription: Yup.string().required('Career description is required'),
//     //         achievements: Yup.string().required('Achievements is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         email: Yup.string().email('Invalid email address').required('Email is required'),
//     //         number: Yup.number().required('Phone number is required'),
//     //         address: Yup.string().required('Address is required'),
//     //     }),
//     // ];

//     </div>
//   )
// }

// export defaulv>
//  // const validationSchema = [
//     //     Yup.object().shape({
//     //         image: Yup.string().required('Image is required'),
//     //         username: Yup.string()
//     //             .min(3, 'Must be 4 characters or more')
//     //             .max(150, 'Must be 30 characters or less')
//     //             .required('Username is required'),
//     //         role: Yup.string()
//     //             .min(3, 'Must be 8 characters or more')
//     //             .max(150, 'Must be 100 characters or less')
//     //             .required('Role is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         qualification: Yup.string().required('Qualification is required'),
//     //         year: Yup.string().required('Year is required'),
//     //         gpa: Yup.string().required('GPA is required'),
//     //         university: Yup.string().required('University is required'),
//     //         location: Yup.string().required('Location is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         experiences: Yup.string().required('Experiences is required'),
//     //         skillname: Yup.string().required('Skill name is required'),
//     //         proficiency: Yup.number().required('Proficiency is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         professionalDescription: Yup.string().required('Professional description is required'),
//     //         careerDescription: Yup.string().required('Career description is required'),
//     //         achievements: Yup.string().required('Achievements is required'),
//     //     }),
//     //     Yup.object().shape({
//     //         email: Yup.string().email('Invalid email address').required('Email is required'),
//     //         number: Yup.number().required('Phone number is required'),
//     //         address: Yup.string().required('Address is required'),
//     //     }),
//     // ];




// import React, { useState, useEffect } from "react";
// import Form from "react-bootstrap/Form";
// import Button from "react-bootstrap/Button";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import FormEduDet from "./forms/FormEduDet";
// import FormPerDet from "./forms/FormPerDet";
// import FormsContDet from "./forms/FormsContDet";
// import FormProfDet from "./forms/FormProfDet";
// import FormSkills from "./forms/FormSkills";
// import { Stepper, Step } from "react-form-stepper";
// import { Col, Container, Row } from "react-bootstrap";

// const Forms = () => {
//     const navigate = useNavigate();
//     const [goSteps, setGoSteps] = useState(0);

//     const params = useParams();
//     const { id } = params;

//     const defaultValues = {
//         image: '',
//         username: '',
//         role: '',
//         qualification: '',
//         year: '',
//         gpa: '',
//         university: '',
//         location: '',
//         qualification1: '',
//         year1: '',
//         gpa1: '',
//         university1: '',
//         location1: '',
//         professionalDescription: '',
//         careerDescription: '',
//         experiences: '',
//         skillname: '',
//         proficiency: '',
//         skillname1: '',
//         proficiency1: '',
//         achievements: '',
//         email: '',
//         number: '',
//         address: '',
//     };

//     const [product, setProduct] = useState(defaultValues);

//     useEffect(() => {
//         if (!id) {
//             // id is not available
//             return;
//         }
//         axios.get('http://localhost:8081/resume/' + id).then((res) => {
//             const temp = { ...defaultValues, ...res.data };
//             setProduct(temp);
//         });
//     }, []);

//     const validationSchema = Yup.object().shape({
//         image: Yup.string().required('Image is required'),
//         username: Yup.string()
//             .min(3, 'Must be 4 characters or more')
//             .max(150, 'Must be 30 characters or less')
//             .required('Username is required'),
//         role: Yup.string()
//             .min(3, 'Must be 8 characters or more')
//             .max(150, 'Must be 100 characters or less')
//             .required('Role is required'),
//         qualification: Yup.string().required('Qualification is required'),
//         year: Yup.string().required('Year is required'),
//         gpa: Yup.string().required('GPA is required'),
//         university: Yup.string().required('University is required'),
//         location: Yup.string().required('Location is required'),
//         experiences: Yup.string().required('Experiences is required'),
//         skillname: Yup.string().required('Skill name is required'),
//         proficiency: Yup.number().required('Proficiency is required'),
//         professionalDescription: Yup.string().required('Professional description is required'),
//         careerDescription: Yup.string().required('Career description is required'),
//         achievements: Yup.string().required('Achievements is required'),
//         email: Yup.string().email('Invalid email address').required('Email is required'),
//         number: Yup.number().required('Phone number is required'),
//         address: Yup.string().required('Address is required'),
//     });

//     const formik = useFormik({
//         initialValues: product,
//         enableReinitialize: true,
//         validationSchema: validationSchema,
//         onSubmit: (values) => {
//             console.log(JSON.stringify(values, null, 2));
//             if (id) {
//                 // id is available, update request
//                 axios
//                     .patch('http://localhost:8081/resume/' + id, values)
//                     .then(function (response) {
//                         console.log(response);
//                         navigate('/');
//                     })
//                     .catch(function (error) {
//                         console.log(error);
//                     });
//             } else {
//                 //id is not available create request
//                 axios
//                     .post("http://localhost:8081/resume", values)
//                     .then(function (response) {
//                         console.log(response);
//                         navigate("/");
//                     })
//                     .catch(function (error) {
//                         console.log(error);
//                     });
//             }
//         },
//     })

//     return (
//         <Container className="w-50 shadow my-5 px-4">
//             <Row>
//                 <Col>
//                     <Stepper activeStep={goSteps} className="mt-3">
//                         <Step onClick={() => setGoSteps(0)} label="Personal Details" />
//                         <Step onClick={() => setGoSteps(1)} label="Educational Details" />
//                         <Step onClick={() => setGoSteps(2)} label="Professional Details" />
//                         <Step onClick={() => setGoSteps(3)} label="Contact Details" />
//                         <Step onClick={() => setGoSteps(4)} label="Skill Details" />
//                     </Stepper>

//                     {goSteps === 0 && (
//                         <div className='container'>
//                             <Form onSubmit={formik.handleSubmit} className="mt-2">
//                                 <h1 className="text-center">Personal Details</h1>
//                                 <FormPerDet formik={formik} />
//                                 {/* pass any other required props to the FormPerDet component */}
//                                 <Button variant="primary" type="submit" className="mt-3 mb-5 d-flex mx-auto">
//                                     Next
//                                 </Button>
//                             </Form>
//                         </div>)}

//                     {goSteps === 1 && (
//                         <div className='container'>
//                             <Form onSubmit={formik.handleSubmit} className="mt-5">
//                                 <h1 className="text-center">Educational Details</h1>
//                                 <FormEduDet formik={formik} />
//                                 <Button variant="primary" type="submit" className="mt-3 mb-5 d-flex mx-auto">
//                                     Next
//                                 </Button>
//                             </Form>
//                         </div>)}

//                     {goSteps === 2 && (
//                         <div className='container'>
//                             <Form onSubmit={formik.handleSubmit} className="mt-5">
//                                 <h1 className="text-center">Professional Details</h1>
//                                 <FormProfDet formik={formik} />
//                                 <Button variant="primary" type="submit" className="mt-3 mb-5 d-flex mx-auto">
//                                     Next
//                                 </Button>
//                             </Form>
//                         </div>)}

//                     {goSteps === 3 && (
//                         <div className='container'>
//                             <Form onSubmit={formik.handleSubmit} className="mt-5">
//                                 <h1 className="text-center">Contact Details</h1>
//                                 <FormsContDet formik={formik} />
//                                 <Button variant="primary" type="submit" className="mt-3 mb-5 d-flex mx-auto">
//                                     Next
//                                 </Button>
//                             </Form>
//                         </div>)}

//                     {goSteps === 4 && (
//                         <div className='container'>
//                             <Form onSubmit={formik.handleSubmit} className="mt-5">
//                                 <h1 className="text-center">Skill Details</h1>
//                                 <FormSkills formik={formik} />
//                                 <Button variant="primary" type="submit" className="mt-3 mb-5 d-flex mx-auto">
//                                     Next
//                                 </Button>
//                             </Form>
//                         </div>)}
//                 </Col>
//             </Row>
//         </Container>
//     );
// };

// export default Forms;

