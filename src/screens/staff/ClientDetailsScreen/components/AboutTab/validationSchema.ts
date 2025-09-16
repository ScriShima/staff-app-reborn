import * as yup from 'yup';
export const phoneRegExp =
  /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;

export const schema = yup.object().shape({
  name: yup.string(),
  surname: yup.string(),
  phone: yup.string(),
  email: yup.string().email('enter a valid email'),
  notes: yup.string().nullable(),
  address: yup.string(),
  city: yup.string(),
  region_stage: yup.string(),
  zipCode: yup.string().required(),
});
