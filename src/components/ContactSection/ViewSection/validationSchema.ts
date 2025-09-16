import * as yup from 'yup';

export const schema = yup.object().shape({
  note: yup.string().min(3, 'Notes must be at least 3 characters long'),
});
