import { palette } from '@clinic/theme';

export default {
  container: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  dayWithMonth: {
    flexDirection: 'column',
    // paddingLeft: 5,
    paddingTop: 5,
    alignItems: 'center',
    width: '17%'
  },
  bigCenteredBoldText: {
    // fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  smallCenteredText: {
    fontSize: 12,
    paddingTop: 5,
    textAlign: 'center',
  },
  bookingDetails: {
    flexDirection: 'column',
    paddingLeft: 20,
  },
  smallText: {
    fontSize: 12,
    paddingTop: 5,
  },
  smallGreyText: {
    fontSize: 12,
    paddingTop: 5,
    color: palette.text.grey,
  },
  bookingPriceAndArrow: {
    flexDirection: 'row',
    marginLeft: 'auto',
    alignItems: 'center',
  },
  noDataIcon: {
    marginTop: 50,
    marginBottom: 20,
    fontSize: 50,
    alignSelf: 'center',
  },
  boxImage: {
    marginTop: 50,
    marginBottom: 20,
    width: 60,
    height: 60,
    alignSelf: 'center',
  },
};
