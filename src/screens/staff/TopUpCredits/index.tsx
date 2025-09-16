import React, { useEffect, useState } from 'react';
import { translate } from 'i18n';
import messages from './messages';
import { Formik } from 'formik';
import * as Yup from 'yup';
import AppStyle from 'theme/AppStyle';
import FormPicker from 'components/FormPicker';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import useTheme from 'hooks/useTheme';
import FooterButton from 'components/FooterButton';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from 'navigators/constants';
import { ScrollView } from 'react-native-gesture-handler';
import CustomText from 'components/CustomText';
import { SafeAreaView, TextInput, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectBundles,
  selectCreditBalance,
  selectInitPayments,
} from 'containers/BlastContainer/slice/selectors';
import { getCreditBalance } from 'containers/BlastContainer/slice/saga';
import BlastContainer from 'containers/BlastContainer';
import useBlastContainerSlice from 'containers/BlastContainer/slice';
import {
  cleanInitPaymentAction,
  getPaymentProcesorsAction,
  initializePaymentAction,
} from 'containers/BlastContainer/slice/actions';
import { getCreditBalanceAction } from 'containers/BlastContainer/slice/actions';
import { navigateAction } from 'providers/NavigationProvider/actions';

const Categories = [
  {
    id: 1,
    name: translate(messages.smsCredit.scope, messages.smsCredit.options),
  },
];
const Bundle = [
  {
    value: 1,
    label: translate(messages.bundle.scope, messages.bundle.options),
  },
];
const Processor = [{ id: 1, name: 'GoCardless' }];

const TopUpCredits: React.FC<ITopUpCreditsProps> = () => {
  // useBlastContainerSlice();
  const navigate = useNavigation();
  const dispatch = useDispatch();
  const bundlesList = useSelector(selectBundles);
  const balance = useSelector(selectCreditBalance);
  useEffect(() => {
    dispatch(getPaymentProcesorsAction());
    dispatch(getCreditBalanceAction());
  }, []);

  const [credit, setCredit] = useState('');
  const [myBundles, setMyBundles] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState();
  const [payment, setPayment] = useState();
  const [bundle, setBundle] = useState();
  const styles = makeStyles();
  const theme = useTheme();
  const linkToWebView = useSelector(selectInitPayments);
  const [selectedBundle, setSelectedBundle] = useState(bundlesList[0]);

  const handleSubmit = () => {
    dispatch(
      initializePaymentAction({
        bundle: Number(selectedBundle),
        salon_id: 1,
        category: 'sms',
      }),
    );
  };
  useEffect(() => {
    if (linkToWebView) {
      navigate.navigate(SCREENS.WEBVIEW, { link: linkToWebView });
      dispatch(cleanInitPaymentAction());
    }
  }, [linkToWebView]);

  return (
    <>
      <BlastContainer />
      <View style={{ flex: 1, justifyContent: 'space-between' }}>
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: theme.space.s }}>
          <CustomText style={styles.purchase}>
            {translate(
              messages.purcheSmsBundle.scope,
              messages.purcheSmsBundle.options,
            )}
          </CustomText>
          <Formik
            enableReinitialize
            initialValues={{
              balance: balance.toString(),
              categories: Categories[0].value,
              bundle: bundlesList[0]?.value,
              processor: Processor[0].value,
            }}
            validationSchema={Yup.object({
              balance: Yup.number().required(),
            })}
            onSubmit={(values) => console.log(values)}>
            {({ handleSubmit, values }) => (
              <>
                <CustomText
                  style={[
                    {
                      color: theme.colors.textColor,
                      marginTop: 12,
                      fontSize: theme.fontSizes.large,
                    },
                  ]}>
                  {translate(messages.balance.scope, messages.balance.options)}
                </CustomText>
                <TextInput
                  style={[AppStyle.nonEditableInput]}
                  value={values.balance}
                  editable={false}
                />
                <FormPicker
                  label={translate(messages.cat.scope, messages.cat.options)}
                  selectedValue={selectedCategories}
                  onValueChange={(newValue) => setSelectedCategories(newValue)}
                  data={Categories}
                />
                <FormPicker
                  label={translate(
                    messages.bundle.scope,
                    messages.bundle.options,
                  )}
                  selectedValue={selectedBundle}
                  onValueChange={(newValue) => setSelectedBundle(newValue)}
                  data={bundlesList}
                />
                <FormPicker
                  label={translate(
                    messages.payment.scope,
                    messages.payment.options,
                  )}
                  selectedValue={payment}
                  onValueChange={(newValue) => setPayment(newValue)}
                  data={Processor}
                />
              </>
            )}
          </Formik>
        </ScrollView>
        <SafeAreaView>
          <FooterButton purchase={true} onPress={() => handleSubmit()} />
        </SafeAreaView>
      </View>
    </>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  purchase: {
    fontWeight: 'bold',
    marginVertical: theme.space.xs,
    fontSize: theme.fontSizes.large,
    color: theme.colors.textColor,
  },
}));
export interface IFormPickerProps {
  label: string;
  selectedValue: number | undefined;
  onValueChange: (newValue: any) => void;
  data: { value: number; label: string }[];
}
export interface ITopUpCreditsProps {}
export default TopUpCredits;
