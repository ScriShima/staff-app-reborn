import { Platform, StatusBar, StyleSheet } from 'react-native';
import React from 'react';

export default {
  /** * -- Header -- ** */
  navBadgeText: {
    position: 'absolute',
    top: -2,
    right: 0,
    fontFamily: 'Montserrat-Regular',
    fontSize: 10,
    color: 'rgba(255, 255, 255, 1)',
    backgroundColor: 'rgba(204, 0, 0, 1)',
    borderRadius: 10,
    paddingVertical: 2,
    paddingHorizontal: 4,
  },

  /** * -- Content -- ** */
  layoutDefault: {
    flexGrow: 1,
    backgroundColor: 'rgba(233, 131, 79, 1)',
  },

  /** * -- Image Background -- ** */
  bgImg: {
    width: '100%',
    height: '100%',
  },

  /** -- Offers-- * */
  offerLayout: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginVertical: 15,
  },

  favItems: {
    marginBottom: 30,
    borderRadius: 10,
    elevation: 10,
    shadowOffset: {
      width: 15,
      height: 15,
    },
    shadowColor: '#333',
    shadowOpacity: 0.1,
    shadowRadius: 0,
  },

  favImg: {
    width: '100%',
    height: 165,
    borderRadius: 10,
  },

  bgCoverLayout: {
    position: 'absolute',
    width: '100%',
    height: 165,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 10,
  },

  favBtn: {
    position: 'absolute',
    width: '100%',
    alignItems: 'flex-end',
    padding: 10,
  },
  favBtn2: {
    position: 'absolute',
    width: '100%',
    alignItems: 'flex-end',
    padding: 10,
    top: 120,
  },
  favBtnIcon: {
    fontSize: 24,
    color: 'rgba(239, 188, 14, 1)',
  },

  hotelFeatures: {
    position: 'absolute',
    width: '100%',
    height: 165,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  hotelDesc: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 16,
    color: 'rgba(255, 255, 255, 1)',
    letterSpacing: 1,
    marginBottom: 15,
  },
  hotelStarting: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 11,
    color: 'rgba(255, 255, 255, 1)',
    marginBottom: 5,
  },
  hotelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hotelPrice: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 18,
    color: 'rgba(255, 255, 255, 1)',
    marginRight: 15,
  },
  hotelAccommodation: {
    fontFamily: 'Montserrat-SemiBold',
    fontSize: 11,
    color: 'rgba(255, 255, 255, 1)',
  },
  infoContainer: {
    padding: 40,
    paddingTop: 10,
    backgroundColor: 'transparent',
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fff',
  },
  infoDescription: {
    fontSize: 16,
    marginBottom: 20,
    color: '#fff',
  },
  btnContainer: {
    backgroundColor: '#fff',
    height: 40,
    width: 160,
    borderRadius: 10,
    marginRight: 50,
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnTextContainer: {
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    backgroundColor: '#85D4E7',
  },
  scrollview: {
    flexGrow: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    padding: 10,
  },
};
