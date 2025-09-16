import * as yup from 'yup';

export const schema = yup.object().shape({
  salon_id: yup.string(),
  name: yup.string().required('name is required'),
  abbreviation: yup.string(),
  display_order: yup.string(),
  color: yup.string(),
  notes: yup.string(),
  is_required: yup.boolean(),
});
