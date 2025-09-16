import { palette } from '@clinic/theme';
import { ScreenStackHeaderCenterView } from 'react-native-screens';

export default {

  centeredView: {
    flex: 1,
    flexDirection: 'column',
    bottom: '8%',
    alignSelf: 'center',
    position: 'absolute',
    backgroundColor: "white",
    borderRadius: 10,
    width: '100%',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1,
  },

  centeredView2: {
    flex: 1,
    flexDirection: 'column',
    bottom: 0,
    alignSelf: 'center',
    position: 'absolute',
    backgroundColor: "white",
    borderRadius: 10,
    width: '100%',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1,
  },

  Button: {
    width: '100%',
    justifyContent: 'center',
    borderBottomColor: 'black',
    borderBottomWidth: 0.1,
  },

  buttonOpactiy: {
    height: '100%', 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center'
  },

  container: {
    width: '100%',
    display: 'flex',
    alignSelf: 'center',
    position: 'relative',
    flex: 1,
  },

  clientCell: {
    flexDirection: 'row',
    marginTop: 20,
    marginBottom: 20,
    alignItems: 'center',
    marginLeft: 20,
  },

  clientName: {
    left: 10,
  },

  clientImage: {
    width: 30,
    height: 30,
    borderRadius: 1000,
    marginLeft: 20,
  },
  header: {
    paddingTop: 15,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30
  },

  icon: {
    color: 'gray',
    fontSize: 20,
  },

  serviceContainer: {
    flexDirection: 'row',
    paddingRight: 20,
    marginBottom: 5, 
  },

  iconAndDataRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20,
    paddingTop: 15,
    paddingBottom: 15,
  },

  serviceRowContainer: {
    flexDirection: 'row',
    paddingLeft: 20,
    paddingTop: 15,
    paddingBottom: 15,
    alignItems: 'flex-start', 
  },

  leftSpacingItem: {
    marginLeft: 20
  },

  serviceGreenButton: {
    paddingTop: 5,
    paddingLeft: 20,
    paddingRight: 15,
    color: '#16ba16',
    fontSize: 11,
    textAlignVertical: 'top'
  },

  serviceText: {
    paddingTop: 4,
    paddingLeft: 12,
    fontSize: 15,
    textAlignVertical: 'top'
  },

  moneyTitle: {
    marginTop: 20,
    marginLeft: 25,
    color: 'gray',
  },

  backButton: {
    paddingLeft: 15
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#fff',
    fontSize: 17,
    marginLeft: 'auto'
  },
  editButton: {
    marginLeft: 'auto',
    paddingRight: 15
  },
  headerContainer: {
    flexDirection: 'row',
  },
  separator: {
    width: `100%`,
    borderTopWidth: 1,
    borderTopColor: `#eee`,
    marginTop: 5,
    marginBottom: 2,
    height: 1
  },
  reminderTitle: {
    marginLeft: 20,
    marginTop: 20,
    color: 'black',
  },

  reminderTime: {
    marginLeft: 60,
    // color: 'gray',
  },

  messageButton: {
    // marginTop: 5,
    marginLeft: 15,
    marginBottom: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: 170,
    borderRadius: 4,
    paddingVertical: 7,
    paddingHorizontal: 7,
    backgroundColor: palette.primary,
  },

  repeatTitle: {
    marginLeft: 20,
    marginTop: 20,
    color: 'gray',
  },

  footerButtonsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  moreOptionsButton: {
    alignSelf: 'center',
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    borderTopWidth: 0.3,
  },
  hiddenMoreOptionsPicker: {
    position: 'absolute',
    backgroundColor: 'transparent',
    width: '1000%',
  },
  checkoutButton: {
    alignSelf: 'center',
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    backgroundColor: palette.primary,
  },
  bgImg: {
    position: 'absolute',
    width: '100%',
    height: 70,
    backgroundColor: '#3222AE'
  },
  servicesListContainer: {
    flexDirection: 'column', 
    padding: 0,
  },
  paidButton: {
    alignSelf: 'center',
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    backgroundColor: '#aaa',
  },
  cancelButton: {
    alignSelf: 'center',
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 50,
    backgroundColor: '#808080',
  }
}
