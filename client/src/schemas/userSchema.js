import * as yup from 'yup'

export const userSchema = yup.object({
    name: yup.string().min(2).max(25).required('Please enter your name'),
    email: yup.string().email().required('Please enter your email'),
    number: yup.string()
        .matches(/^\d{11}$/, "Number must be exactly 11 digits")
        .required("Number is required"),
    gender: yup.string().required('Please select your gender')
})