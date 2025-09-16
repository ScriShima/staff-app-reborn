import * as yup from 'yup';
export const phoneRegExp =
  /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;

export const schema = yup.object().shape({
  name: yup.string().required('Name is required field'),
  surname: yup.string().required('Surname is required field'),
  phone: yup.string().matches(phoneRegExp, 'Phone number is not valid'),
  email: yup.string().email('enter a valid email'),
  amount: yup.number(),
  notes: yup.string().nullable(),
});
