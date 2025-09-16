import * as Yup from 'yup';

export default Yup.object().shape({
  name: Yup.string(),
  phone: Yup.string(),
  email: Yup.string(),
  balance: Yup.string(),
  notes: Yup.string(),
});
