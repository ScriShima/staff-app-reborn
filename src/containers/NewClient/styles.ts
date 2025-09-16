import { makeStyleSheet } from 'theme/makeStyleSheet';

export const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.space.s,
    paddingTop: theme.insets.top,
  },
  pickerItem: {
    color: theme.colors.textColor,
  },
  picker: {
    backgroundColor: theme.colors.background,
    color: theme.colors.textColor,
  },
  title: {
    alignSelf: 'flex-start',
    paddingVertical: theme.space.m,
    fontSize: theme.fontSizes.medium,
    fontWeight: '500',
    color: theme.colors.primary,
  },
  rowButton: {
    paddingVertical: 16,
    backgroundColor: theme.colors.background,
    borderRadius: theme.space.xxs,
    paddingHorizontal: theme.space.xxxs,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    borderWidth: 0.5,
    padding: 8,
    borderRadius: 4,
    color: theme.colors.textColor,
    borderColor: 'grey',
    marginVertical: theme.space.xxxs,
  },
  inputHolder: {
    paddingVertical: 12,
  },
  label: {
    color: theme.colors.textColor,
    paddingVertical: 6,
  },
  buttonHolder: {
    marginVertical: 24,
    width: '100%',
    alignItems: 'center',
  },

  notesInput: {
    borderWidth: 0.5,
    padding: 8,

    borderRadius: 4,
    color: theme.colors.textColor,
    borderColor: 'grey',
    marginVertical: theme.space.xxxs,
    height: 120,
  },
  accordionHolder: {
    marginTop: theme.space.m,
  },
  checkBoxText: {
    color: theme.colors.textColor,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  additionalInfo: {
    paddingVertical: theme.space.m,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 120,
    resizeMode: 'cover',
    backgroundColor: 'lightgray',
  },
}));
