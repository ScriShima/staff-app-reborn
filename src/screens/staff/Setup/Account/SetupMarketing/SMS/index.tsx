import React from 'react';
import { Container, Content, Form } from 'native-base';
import NavigationService from '@clinic/services/Navigation';
import Styles from '@clinic/screen/Staff/OnlineBooking/Styles';
import { Header, FooterButton } from '@clinic/components';
import { CheckBox } from 'react-native-elements';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import times, { TIMES_ARRAY } from '../TIMES';
import { SafeAreaView, TextInput, View } from 'react-native';
import { translate } from 'i18n';
import messages from './messages';
import AppStyle from 'Theme/AppStyle';
import SelectDropdown from 'react-native-select-dropdown';
import CustomText from 'components/CustomText';

export default class extends React.Component {
  handleContinue() {
    Navigation.navigate('Setup');
  }

  render() {
    return (
      <Container>
        <Header
          title={translate(
            messages.marketingSMS.scope,
            messages.marketingSMS.options,
          )}
        />

        <Formik
          onSubmit={this.handleContinue}
          enableReinitialize
          initialValues={{
            withdraw_sms: false,
            withdraw_notification_message: translate(
              messages.nofMess.scope,
              messages.nofMess.options,
            ),
            withdraw_notification_subject: translate(
              messages.nofSubject.scope,
              messages.nofSubject.options,
            ),

            refund_sms: false,
            refund_notification_message: translate(
              messages.nofRefMess.scope,
              messages.nofRefMess.options,
            ),
            refund_notification_subject: translate(
              messages.nofRefSubject.scope,
              messages.nofRefSubject.options,
            ),

            sms_reminder: true,
            sms_reminder_time: times[38].value,
            sms_reminder_message: translate(
              messages.smsRemMess.scope,
              messages.smsRemMess.options,
            ),
            sms_reminder_days: '1',

            sms_noshow: true,
            sms_noshow_time: times[18].value,
            sms_noshow_message: '',
            sms_noshow_days_after: '0',
            sms_noshow_hours_after: '0',

            online_booking: false,
            online_booking_message: translate(
              messages.bookingMess.scope,
              messages.bookingMess.options,
            ),

            feedback_enabled: true,
            feedback_time: times[38].value,
            feedback_message: translate(
              messages.feedbackMess.scope,
              messages.feedbackMess.options,
            ),

            bd_enable: true,
            bd_time: times[34].value,

            bd_staff_enabled: true,
            bd_staff_time: times[16].value,
            bd_days_staff: '1',
            bd_staff_email: '',

            daily_receipts_enabled: true,
            daily_receipts_time: times[32].value,
            weekly_receipts_enabled: true,
            weekly_receipts_time: times[32].value,
            receipts_phone: '07428878728',

            daybook_new: true,
            daybook_new_msg: translate(
              messages.daybookNewMsg.scope,
              messages.daybookNewMsg.options,
            ),
            daybook_reschedule: false,
            daybook_reschedule_msg: translate(
              messages.daybookResMsg.scope,
              messages.daybookResMsg.options,
            ),
            daybook_cancel: false,
            daybook_cancel_msg: translate(
              messages.daybookCancelMsg.scope,
              messages.daybookCancelMsg.options,
            ),

            treatments_cron: true,
            treatments_time: times[26].value,
            products_cron: true,
            products_time: times[28].value,
          }}
          // validationSchema={validationSchema}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit: formikSubmit,
            setFieldValue,
            values,
          }) => (
            <>
              <Content>
                <Form>
                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientAccBalanceSmsNof.scope,
                      messages.clientAccBalanceSmsNof.options,
                    )}
                    checked={values.withdraw_sms}
                    onPress={() =>
                      setFieldValue('withdraw_sms', !values.withdraw_sms)
                    }
                  />

                  <CustomText style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sentTextSms.scope,
                      messages.sentTextSms.options,
                    )}
                  </CustomText>

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientAccBalanceNofTpl.scope,
                      messages.clientAccBalanceNofTpl.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('withdraw_notification_message')}
                    onBlur={handleBlur('withdraw_notification_message')}
                    value={values.withdraw_notification_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientAccBalanceSubTpl.scope,
                      messages.clientAccBalanceSubTpl.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('withdraw_notification_subject')}
                    onBlur={handleBlur('withdraw_notification_subject')}
                    value={values.withdraw_notification_subject}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientAccBalanceRefundSms.scope,
                      messages.clientAccBalanceRefundSms.options,
                    )}
                    checked={values.refund_sms}
                    onPress={() =>
                      setFieldValue('refund_sms', !values.refund_sms)
                    }
                  />
                  <CustomText style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendTextRe.scope,
                      messages.sendTextRe.options,
                    )}
                  </CustomText>

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientAccBalanceRefNofTplSMS.scope,
                      messages.clientAccBalanceRefNofTplSMS.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('refund_notification_message')}
                    onBlur={handleBlur('refund_notification_message')}
                    value={values.refund_notification_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientAccBalanceRefNofSubTpl.scope,
                      messages.clientAccBalanceRefNofSubTpl.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('refund_notification_subject')}
                    onBlur={handleBlur('refund_notification_subject')}
                    value={values.refund_notification_subject}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientSMSAppRemEn.scope,
                      messages.clientSMSAppRemEn.options,
                    )}
                    checked={values.sms_reminder}
                    onPress={() =>
                      setFieldValue('sms_reminder', !values.sms_reminder)
                    }
                  />
                  <CustomText style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendAppRemClien.scope,
                      messages.sendAppRemClien.options,
                    )}
                  </CustomText>

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppRemTime.scope,
                      messages.clientSMSAppRemTime.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.email_appointment_reminder_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppRemMess.scope,
                      messages.clientSMSAppRemMess.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('sms_reminder_message')}
                    onBlur={handleBlur('sms_reminder_message')}
                    value={values.sms_reminder_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppRemDayBeforeNof.scope,
                      messages.clientSMSAppRemDayBeforeNof.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('sms_reminder_days')}
                    onBlur={handleBlur('sms_reminder_days')}
                    value={values.sms_reminder_days}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientSMSAppNoShowEn.scope,
                      messages.clientSMSAppNoShowEn.options,
                    )}
                    checked={values.sms_noshow}
                    onPress={() =>
                      setFieldValue('sms_noshow', !values.sms_noshow)
                    }
                  />
                  <CustomText style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendNoShowNof.scope,
                      messages.sendNoShowNof.options,
                    )}
                  </CustomText>

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppNoShowNofTime.scope,
                      messages.clientSMSAppNoShowNofTime.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.sms_noshow_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppNoShowNofMess.scope,
                      messages.clientSMSAppNoShowNofMess.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('sms_noshow_message')}
                    onBlur={handleBlur('sms_noshow_message')}
                    value={values.sms_noshow_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppNoShowNofDayAfterApp.scope,
                      messages.clientSMSAppNoShowNofDayAfterApp.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('sms_noshow_days_after')}
                    onBlur={handleBlur('sms_noshow_days_after')}
                    value={values.sms_noshow_days_after}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppNoShowNofHAfterApp.scope,
                      messages.clientSMSAppNoShowNofHAfterApp.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('sms_noshow_hours_after')}
                    onBlur={handleBlur('sms_noshow_hours_after')}
                    value={values.sms_noshow_hours_after}
                    placeholder={'Type here'}
                  />
                  <CustomText style={AppStyle.textNote}>
                    {translate(
                      messages.willOverNoShowNof.scope,
                      messages.willOverNoShowNof.options,
                    )}
                  </CustomText>

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientSMSOnlineEn.scope,
                      messages.clientSMSOnlineEn.options,
                    )}
                    checked={values.online_booking}
                    onPress={() =>
                      setFieldValue('online_booking', !values.online_booking)
                    }
                  />
                  <CustomText style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendSMSConfImmApp.scope,
                      messages.sendSMSConfImmApp.options,
                    )}
                  </CustomText>

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSOnlineMess.scope,
                      messages.clientSMSOnlineMess.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('online_booking_message')}
                    onBlur={handleBlur('online_booking_message')}
                    value={values.online_booking_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientSMSAppFeedEn.scope,
                      messages.clientSMSAppFeedEn.options,
                    )}
                    checked={values.feedback_enabled}
                    onPress={() =>
                      setFieldValue(
                        'feedback_enabled',
                        !values.feedback_enabled,
                      )
                    }
                  />
                  <CustomText style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendAppFeedReq.scope,
                      messages.sendAppFeedReq.options,
                    )}
                  </CustomText>

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppFeedTime.scope,
                      messages.clientSMSAppFeedTime.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.feedback_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMSAppFeedMess.scope,
                      messages.clientSMSAppFeedMess.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('feedback_message')}
                    onBlur={handleBlur('feedback_message')}
                    value={values.feedback_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientSMSBdNofEn.scope,
                      messages.clientSMSBdNofEn.options,
                    )}
                    checked={values.bd_enable}
                    onPress={() =>
                      setFieldValue('bd_enable', !values.bd_enable)
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientSMsBDNofTime.scope,
                      messages.clientSMsBDNofTime.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => (values.bd_time = selectedItem)}
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientBBNofStaffEn.scope,
                      messages.clientBBNofStaffEn.options,
                    )}
                    checked={values.bd_staff_enabled}
                    onPress={() =>
                      setFieldValue(
                        'bd_staff_enabled',
                        !values.bd_staff_enabled,
                      )
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clietBdStaffNof.scope,
                      messages.clietBdStaffNof.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.bd_staff_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientBdDayBefore.scope,
                      messages.clientBdDayBefore.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bd_days_staff')}
                    onBlur={handleBlur('bd_days_staff')}
                    value={values.bd_days_staff}
                    placeholder={'Type here'}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.clientBdStaffNofEmail.scope,
                      messages.clientBdStaffNofEmail.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bd_staff_email')}
                    onBlur={handleBlur('bd_staff_email')}
                    value={values.bd_staff_email}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.dailySMSReciptsSummary.scope,
                      messages.dailySMSReciptsSummary.options,
                    )}
                    checked={values.daily_receipts_enabled}
                    onPress={() =>
                      setFieldValue(
                        'daily_receipts_enabled',
                        !values.daily_receipts_enabled,
                      )
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.dailySMSRecipts.scope,
                      messages.dailySMSRecipts.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.daily_receipts_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.weeklySMSReciptsSummary.scope,
                      messages.weeklySMSReciptsSummary.options,
                    )}
                    checked={values.weekly_receipts_enabled}
                    onPress={() =>
                      setFieldValue(
                        'weekly_receipts_enabled',
                        !values.weekly_receipts_enabled,
                      )
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.weeklySMSReciptsSummaryTime.scope,
                      messages.weeklySMSReciptsSummaryTime.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.weekly_receipts_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.reciptsSummaryPhoneNum.scope,
                      messages.reciptsSummaryPhoneNum.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('receipts_phone')}
                    onBlur={handleBlur('receipts_phone')}
                    value={values.receipts_phone}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookClientSMSNof.scope,
                      messages.daybookClientSMSNof.options,
                    )}
                    checked={values.daybook_new}
                    onPress={() =>
                      setFieldValue('daybook_new', !values.daybook_new)
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.daybookClientSMSNofNewApp.scope,
                      messages.daybookClientSMSNofNewApp.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('daybook_new_msg')}
                    onBlur={handleBlur('daybook_new_msg')}
                    value={values.daybook_new_msg}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookClientSMSNofAppRes.scope,
                      messages.daybookClientSMSNofAppRes.options,
                    )}
                    checked={values.daybook_reschedule}
                    onPress={() =>
                      setFieldValue(
                        'daybook_reschedule',
                        !values.daybook_reschedule,
                      )
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.daybookClientSMSNofAppMess.scope,
                      messages.daybookClientSMSNofAppMess.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('daybook_reschedule_msg')}
                    onBlur={handleBlur('daybook_reschedule_msg')}
                    value={values.daybook_reschedule_msg}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookClientSMSNofAppCanceled.scope,
                      messages.daybookClientSMSNofAppCanceled.options,
                    )}
                    checked={values.daybook_cancel}
                    onPress={() =>
                      setFieldValue('daybook_cancel', !values.daybook_cancel)
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.daybookClientSMSNofCanceled.scope,
                      messages.daybookClientSMSNofCanceled.options,
                    )}
                  </CustomText>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('daybook_cancel_msg')}
                    onBlur={handleBlur('daybook_cancel_msg')}
                    value={values.daybook_cancel_msg}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={Platform.OS === 'ios' && 16 ? 20 * 16 : null}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.marketingSMSMonthTreat.scope,
                      messages.marketingSMSMonthTreat.options,
                    )}
                    checked={values.treatments_cron}
                    onPress={() =>
                      setFieldValue('treatments_cron', !values.treatments_cron)
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.marketingSMSMonthTreatNofTime.scope,
                      messages.marketingSMSMonthTreatNofTime.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.treatments_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.marketingSMSMonthProdNofTime.scope,
                      messages.marketingSMSMonthProdNofTime.options,
                    )}
                    checked={values.products_cron}
                    onPress={() =>
                      setFieldValue('products_cron', !values.products_cron)
                    }
                  />

                  <CustomText style={AppStyle.title}>
                    {translate(
                      messages.marketingSMSMonthProdNofTimee.scope,
                      messages.marketingSMSMonthProdNofTimee.options,
                    )}
                  </CustomText>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) =>
                      (values.products_time = selectedItem)
                    }
                    buttonTextAfterSelection={(selectedItem) => selectedItem}
                    rowTextForSelection={(item) => item}
                  />
                </Form>
              </Content>

              <SafeAreaView>
                <FooterButton
                  primaryTitle={translate(
                    messages.save.scope,
                    messages.save.options,
                  )}
                  primaryOnPress={formikSubmit}
                  isShowingSecondary
                  secondaryTitle={translate(
                    messages.cancel.scope,
                    messages.cancel.options,
                  )}
                  secondaryOnPress={NavigationService.back}
                />
              </SafeAreaView>
            </>
          )}
        </Formik>
      </Container>
    );
  }
}
