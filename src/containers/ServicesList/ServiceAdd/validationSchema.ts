import * as Yup from 'yup';

export default Yup.object().shape({
  title: Yup.string().required(),
  ob_desc: Yup.string(),
  services_category_id: Yup.string(),
  salon_id: Yup.string(),

  duration: Yup.number().typeError('Duration must be a number').min(0),
  price_no_tax: Yup.number().typeError('Duration must be a number').min(0),
  price: Yup.number().typeError('Duration must be a number').min(0),
  tax_id: Yup.string(),

  bgcolor: Yup.string(),
  text_color: Yup.string(),
  db_bgcolor: Yup.string(),
  db_text_color: Yup.string(),

  resource_category_id: Yup.string(),
  available_from_date: Yup.string(),
  available_to_date: Yup.string(),
  available_from_days: Yup.string(),
  available_to_days: Yup.string(),
  ob_weekly_limit: Yup.string(),
  ob_shop_enabled: Yup.string(),
  open_price_enabled: Yup.string(),
  treatment_protocol: Yup.string(),
  product_prescription: Yup.string(),
});
