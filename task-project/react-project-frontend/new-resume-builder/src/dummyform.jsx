

// import axios from "axios";
// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { Stepper, Step } from "react-form-stepper";
// import { Button, Col, Container, Row } from "react-bootstrap";
// import { useForm } from "react-hook-form";

// const ResumeForm = () => {

//     const navigate = useNavigate();
//     const [goSteps, setGoSteps] = useState(0);
//     const [activeStep, setActiveStep] = useState(0);

//     const [formErrors, setFormErrors] = useState({});

//     const validateForm = () => {
//         const errors = {};

//         // Perform validations for each step
//         if (activeStep === 0) {
//             if (!formData.username) {
//                 errors.username = "Username is required.";
//             }
//             if (!formData.image) {
//                 errors.image = "Image is required";
//             }
//             if (!formData.role) {
//                 errors.role = "Role is required";
//             }
//         } else if (activeStep === 1) {
//             if (formData.education.length === 0) {
//                 errors.education = "At least one education entry is required.";
//             } else {
//                 formData.education.forEach((education, index) => {
//                     if (!education.qualification) {
//                         errors[`education.${index}.qualification`] =
//                             "Qualification is required.";
//                     }
//                     if (!education.year) {
//                         errors[`education.${index}.year`] = "Year is required.";
//                     }
//                     if (!education.gpa) {
//                         errors[`education.${index}.gpa`] = "GPA is required.";
//                     }
//                     if (!education.location) {
//                         errors[`education.${index}.location`] = "Location is required.";
//                     }
//                     if (!education.university) {
//                         errors[`education.${index}.university`] = "University is required.";
//                     }
//                 });
//             }
//         } else if (activeStep === 2) {
//             if (!formData.professionalDescription) {
//                 errors.professionalDescription = "Professional description is required.";
//             }
//             if (!formData.careerDescription) {
//                 errors.careerDescription = "Career description is required.";
//             }
//             if (!formData.achievements) {
//                 errors.achievements = "Achievements are required.";
//             }
//             if (!formData.experiences) {
//                 errors.experiences = "Experiences are required.";
//             }
//         } else if (activeStep === 3) {
//             if (!formData.email) {
//                 errors.email = "Email is required.";
//             }
//             if (!formData.number) {
//                 errors.number = "Number is required.";
//             }
//             if (!formData.address) {
//                 errors.address = "Address is required.";
//             }
//         } else if (activeStep === 4) {
//             if (formData.skills.length === 0) {
//                 errors.skills = "At least one skill entry is required.";
//             } else {
//                 formData.skills.forEach((skill, index) => {
//                     if (!skill.skillname) {
//                         errors[`skills.${index}.skillname`] = "Skill name is required.";
//                     }
//                     if (!skill.proficiency) {
//                         errors[`skills.${index}.proficiency`] = "Proficiency is required.";
//                     }
//                 });
//             }
//         }

//         setFormErrors(errors);
//         return Object.keys(errors).length === 0; // Returns true if there are no errors
//     };


//     const handleNext = () => {
//         const isValid = validateForm();

//         if (isValid) {
//             setFormErrors({});
//             setActiveStep((prevStep) => prevStep + 1);
//         }
//     };

//     const handlePrevious = () => {
//         setActiveStep((prevStep) => prevStep - 1);
//     };

//     const {
//         register,
//         handleSubmit,
//         formState: { isSubmitting },
//     } = useForm();

//     const params = useParams()
//     const { id } = params;

//     const [formData, setFormData] = useState({
//         // Initial form data
//         image: "",
//         username: "",
//         role: "",
//         education: [
//             {
//                 qualification: "",
//                 year: "",
//                 gpa: "",
//                 university: "",
//                 location: "",
//             },
//             {
//                 qualification: "",
//                 year: "",
//                 gpa: "",
//                 university: "",
//                 location: "",
//             },
//         ],
//         professionalDescription: "",
//         careerDescription: "",
//         experiences: "",
//         skills: [
//             {
//                 skillname: "",
//                 proficiency: "",
//             },
//             {
//                 skillname: "",
//                 proficiency: "",
//             },
//         ],
//         achievements: "",
//         email: "",
//         number: "",
//         address: "",
//     });

//     // Handle form field changes
//     const handleChange = (e) => {
//         const { name, value } = e.target;

//         // Check if the field belongs to a nested array (skills or education)
//         const nestedFieldName = name.split(".");

//         if (nestedFieldName.length === 3) {
//             const [fieldName, index, subFieldName] = nestedFieldName;
//             const updatedNestedArray = [...formData[fieldName]];
//             updatedNestedArray[index][subFieldName] = value;

//             setFormData((prevFormData) => ({
//                 ...prevFormData,
//                 [fieldName]: updatedNestedArray,
//             }));
//         } else {
//             setFormData((prevFormData) => ({
//                 ...prevFormData,
//                 [name]: value,
//             }));
//         }
//     };

//     useEffect(() => {
//         if (id) {
//             fetchUserData();
//         }
//     }, [id]);

//     const fetchUserData = async () => {
//         try {
//             const res = await axios.get(`http://localhost:8089/user/${id}`);
//             const userData = res.data;
//             setFormData(userData);
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     // Handle form submission
//     const onSubmit = async (data) => {
//         try {
//             if (id) {
//                 await axios.patch(`http://localhost:8089/users/${id}`, data);
//                 alert("User updated successfully!");
//             } else {
//                 await axios.post("http://localhost:8089/users", data);
//                 alert("User created successfully!");
//             }

//             navigate("/"); // Redirect to home page
//         } catch (error) {
//             console.log("Error submitting form data:", error);
//         }
//     };

//     const renderStepContent = () => {
//         switch (activeStep) {
//             case 0:
//                 return (
//                     <>
//                         <input
//                             type="text"
//                             placeholder="Username"
//                             {...register("username", { required: true })}
//                         />
//                         {formErrors.username && (
//                             <span className="error">{formErrors.username}</span>
//                         )}
//                         <label className="form-label mb-1">Image:</label>
//                         <input
//                             type="text"
//                             className="form-control mb-1"
//                             {...register("image", { required: true })}
//                             value={formData.image}
//                             onChange={handleChange}
//                             placeholder="Image URL"
//                         />
//                         {formErrors.image && (
//                             <span className="error">{formErrors.image}</span>
//                         )}

//                         <label className="form-label mb-1">Role:</label>
//                         <input
//                             type="text"
//                             className="form-control mb-1"
//                             {...register("role", { required: true })}
//                             // name="role"
//                             value={formData.role}
//                             onChange={handleChange}
                           
//                             placeholder="Role"
//                         />
//                         {formErrors.role && (
//                             <span className="error">{formErrors.role}</span>
//                         )}
//                     </>
//                 );
//             case 1:
//                 return (
//                     <>
//                         {formData.education.map((educationObj, index) => (
//                             <>
//                                 <div key={index} className="d-flex gap-5">
//                                     <div>
//                                         <label className="form-label mb-1">Qualification:</label>
//                                         <input
//                                             type="text"
//                                             className="form-control mb-1"
//                                             name={`education.${index}.qualification`}
//                                             value={educationObj.qualification}
//                                             onChange={handleChange}
//                                             placeholder="Qualification"
//                                         />
//                                         {formErrors.qualification && <p className="text-danger">{formErrors.qualification}</p>}
//                                         <label className="form-label mb-1">Year:</label>
//                                         <input
//                                             type="text"
//                                             className="form-control mb-1"
//                                             name={`education.${index}.year`}
//                                             value={educationObj.year}
//                                             onChange={handleChange}
//                                             placeholder="Year"
//                                         />
//                                         {formErrors.year && <p className="text-danger">{formErrors.year}</p>}
//                                         <label className="form-label mb-1">GPA:</label>
//                                         <input
//                                             type="text"
//                                             className="form-control mb-1"
//                                             name={`education.${index}.gpa`}
//                                             value={educationObj.gpa}
//                                             onChange={handleChange}
//                                             placeholder="GPA"
//                                         />
//                                         {formErrors.gpa && <p className="text-danger">{formErrors.gpa}</p>}
//                                     </div>
//                                     <div>

//                                         <label className="form-label mb-1">University:</label>
//                                         <input
//                                             type="text"
//                                             className="form-control mb-1"
//                                             name={`education.${index}.university`}
//                                             value={educationObj.university}
//                                             onChange={handleChange}
//                                             placeholder="University"
//                                         />
//                                         {formErrors.university && <p className="text-danger">{formErrors.university}</p>}
//                                         <label className="form-label mb-1">Location:</label>
//                                         <input
//                                             type="text"
//                                             className="form-control mb-1"
//                                             name={`education.${index}.location`}
//                                             value={educationObj.location}
//                                             onChange={handleChange}
//                                             placeholder="Location"
//                                         />
//                                         {formErrors.location && <p className="text-danger">{formErrors.location}</p>}
//                                     </div>
//                                 </div>
//                             </>
//                         ))}
//                     </>
//                 );
//             case 2:
//                 return (
//                     <>
//                         <label className="form-label mb-1">Professional Details:</label>
//                         <input
//                             className="form-control mb-1"
//                             type="text"
//                             name="professionalDescription"
//                             value={formData.professionalDescription}
//                             onChange={handleChange}
//                             placeholder="Professional Description"
//                         />
//                         {formErrors.professionalDescription && <p className="text-danger">{formErrors.professionalDescription}</p>}
//                         <label className="form-label mb-1">Career Description:</label>
//                         <input
//                             className="form-control mb-1"
//                             type="text"
//                             name="careerDescription"
//                             value={formData.careerDescription}
//                             onChange={handleChange}
//                             placeholder="Career Description"
//                         />
//                         {formErrors.careerDescription && <p className="text-danger">{formErrors.careerDescription}</p>}
//                         <label className="form-label mb-1">Achievements:</label>
//                         <input
//                             type="text"
//                             className="form-control mb-1"
//                             name="achievements"
//                             value={formData.achievements}
//                             onChange={handleChange}
//                             placeholder="Achievements"
//                         />
//                         {formErrors.achievements && <p className="text-danger">{formErrors.achievements}</p>}
//                         <label className="form-label mb-1">Experiences:</label>
//                         <select
//                             className="form-control mb-1"
//                             name="experiences"
//                             value={formData.experiences}
//                             onChange={handleChange}
//                             placeholder="Experiences"
//                         >
//                             <option value="">Select Any One</option>
//                             <option value="No Experience">No Experience</option>
//                             <option value="internship">Internship</option>
//                             <option value="experienced">Experienced</option>
//                             <option value="1 year">1 year</option>
//                             <option value="2 years">2 years</option>
//                             <option value="3+ years">3+ years</option>
//                         </select>
//                         {formErrors.experiences && <p className="text-danger">{formErrors.experiences}</p>}

//                     </>
//                 );
//             case 3:
//                 return (
//                     <>
//                         <label className="form-label mb-1">Email:</label>
//                         <input
//                             type="email"
//                             className="form-control mb-1"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             placeholder="Email"
//                         />
//                         {formErrors.email && <p className="text-danger">{formErrors.email}</p>}
//                         <label className="form-label mb-1">Number:</label>
//                         <input
//                             type="tel"
//                             className="form-control mb-1"
//                             name="number"
//                             value={formData.number}
//                             onChange={handleChange}
//                             placeholder="Number"
//                         />
//                         {formErrors.number && <p className="text-danger">{formErrors.number}</p>}
//                         <label className="form-label mb-1">Address:</label>
//                         <input
//                             type="text"
//                             className="form-control mb-1"
//                             name="address"
//                             value={formData.address}
//                             onChange={handleChange}
//                             placeholder="Address"
//                         />
//                         {formErrors.address && <p className="text-danger">{formErrors.address}</p>}
//                     </>
//                 );
//             case 4:
//                 return (
//                     <>
//                         {formData.skills.map((skillObj, index) => (
//                             <>
//                                 <div key={index} className="d-flex gap-5">
//                                     <div>
//                                         <label className="form-label mb-1">Skill Name:</label>
//                                         <input
//                                             type="text"
//                                             className="form-control mb-1"
//                                             name={`skills.${index}.skillname`}
//                                             value={skillObj.skillname}
//                                             onChange={handleChange}
//                                             placeholder="Skill Name"
//                                         />
//                                         {formErrors.skillname && <p className="text-danger">{formErrors.skillname}</p>}</div>
//                                     <div>
//                                         <label className="form-label mb-1">Proficiency:</label>
//                                         <input
//                                             type="number"
//                                             className="form-control mb-1"
//                                             name={`skills.${index}.proficiency`}
//                                             value={skillObj.proficiency}
//                                             onChange={handleChange}
//                                             placeholder="Proficiency"
//                                         />
//                                         {formErrors.proficiency && <p className="text-danger">{formErrors.proficiency}</p>}
//                                     </div>
//                                 </div>
//                             </>

//                         ))}
//                     </>
//                 );
//             default:
//                 return null;
//         }
//     };

//     return (
//         <>
//             <Stepper activeStep={activeStep}>
//                 <Step title="Step 1" />
//                 <Step title="Step 2" />
//                 <Step title="Step 3" />
//                 <Step title="Step 4" />
//                 <Step title="Step 5" />
//             </Stepper>

//             <Container className="w-50 shadow mb-5 mt-2 px-4">
//                 <Row>
//                     <Col>

//                         <form onSubmit={handleSubmit(onSubmit)}>
//                             <div>{renderStepContent()}</div>
//                             <div>
//                                 {activeStep > 0 && (
//                                     <Button variant="secondary" onClick={handlePrevious}>
//                                         Previous
//                                     </Button>
//                                 )}
//                                 {activeStep < 4 ? (
//                                     <Button
//                                         variant="primary"
//                                         type="button"
//                                         onClick={handleNext}
//                                         disabled={isSubmitting}
//                                     >
//                                         Next
//                                     </Button>
//                                 ) : (
//                                     <Button
//                                         variant="success"
//                                         type="submit"
//                                         disabled={isSubmitting}
//                                     >
//                                         Submit
//                                     </Button>
//                                 )}
//                             </div>
//                         </form>

//                     </Col>
//                 </Row>
//             </Container>
//         </>
//     );
// };

// export default ResumeForm;
