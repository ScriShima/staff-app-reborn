import * as yup from 'yup';

export const schema = yup.object().shape({
  name: yup.string().required('firstname is required'),
  surname: yup.string(), //.required('lastname is required'),
  phone: yup
    .number()
    .typeError('phone must be a number')
    .positive('phone must be a positive number')
    .integer('phone must be an integer')
    .min(10, 'phone must be at least 10 digits')
    .required('phone is required'),
  // email: yup
  //   .string()
  //   .required('email is required')
  //   .email('eneter a valid email'),
  // password: yup
  //   .string()
  //   .required('Password is required')
  //   .min(8, 'Password must be at least 8 characters long'),
  notes: yup.string(),
});
