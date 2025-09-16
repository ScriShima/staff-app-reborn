import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import CustomText from 'components/CustomText';

const SetupCardProcessing: React.FC<ISetupCardProcessingProps> = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {/* <Header
        title={translate(
          messages.contactSupport.scope,
          messages.contactSupport.options,
        )}
      />
      <LinearGradient
        colors={[palette.primary, palette.secondary]}
        style={styles.bgImg}
      /> */}
      <View style={styles.offerLayout}>
        <View style={styles.infoContainer}>
          <CustomText style={styles.infoDescription}>
            {translate(
              messages.incraseSales.scope,
              messages.incraseSales.options,
            )}
          </CustomText>
          <TouchableOpacity
            style={styles.btnContainer}
            onPress={() => navigation.navigate(SCREENS.CONTACT_SUPPORT, {})}>
            <CustomText style={styles.btnTextContainer}>
              {translate(messages.learnMore.scope, messages.learnMore.options)}
            </CustomText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgImg: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '100%',
  },
  offerLayout: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '20%',
  },
  infoContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  infoDescription: {
    fontSize: 20,
    marginBottom: 20,
    textAlign: 'center',
  },
  btnContainer: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  btnTextContainer: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});
export interface ISetupCardProcessingProps {}

export default SetupCardProcessing;
