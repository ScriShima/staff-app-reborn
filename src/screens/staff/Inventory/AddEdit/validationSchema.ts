import * as Yup from 'yup';

export default Yup.object().shape({
  // salon_id: Yup.number().min(0).required('Salon is required'),
  // products_category_id: Yup.number().min(0).required('A category is required'),
  title: Yup.string().required(),
  price: Yup.number().typeError('Price must be a number').min(0).required(),
  priceInclTax: Yup.number()
    .typeError('Price including tax must be a number')
    .min(0)
    .required(),
  buy_price: Yup.number()
    .typeError('Buy price must be a number')
    .min(0)
    .required(),
  buy_priceInclTax: Yup.number()
    .typeError('Buy price including tax must be a number')
    .min(0)
    .required(),
  // tax_id: Yup.number().min(0),
  // si_unit: Yup.string().required('Si unit is required'),
  description: Yup.string(),
  max_stock: Yup.number()
    .typeError('Max stock must be a number')
    .min(0)
    .required(),
  stock_notification_threshold: Yup.number()
    .typeError('Stock notification trechold must be a number')
    .min(0)
    .required(),
  barcode: Yup.string(),
  lot_number: Yup.string(),
  size: Yup.number(),
});
