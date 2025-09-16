import { palette } from '@clinic/theme';

export default {
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.primary,
    paddingLeft: 10,
    paddingVertical: 10,
  },
  searchBar: {
    color: 'white',
  },
  icon: {
    color: 'white',
    fontSize: 25,
  },
  staffContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingBottom: 5,
    borderBottomWidth: 0.8,
    borderColor: '#d2d2d2',
  },
  staffImage: {
    justifyContent: 'center',
    width: 55,
    height: 55,
    borderRadius: 1000,
    backgroundColor: '#d2d2d2',
  },
  biggerWhiteFont: {
    fontSize: 17,
  },
  nameAndPhone: {
    marginLeft: 20,
    flexDirection: 'column',
  },
  arrowRowNext: {
    fontSize: 18,
  },
  address: {
    fontSize: 14,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
};
