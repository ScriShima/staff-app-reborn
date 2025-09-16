import * as Yup from 'yup';

export const validationSchema = Yup.object().shape({
  title: Yup.string().required(),
  section_id: Yup.string().required('Section is a required field'),
  category: Yup.string(),
  image_url: Yup.string(),
  icon_url: Yup.string(),
  display_order: Yup.boolean(),
});
