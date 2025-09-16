import React from 'react';
import { Container, Content, Form } from 'native-base';
import NavigationService from '@clinic/services/Navigation';
import Styles from '@clinic/screen/Staff/OnlineBooking/Styles';
import { Header, FooterButton } from '@clinic/components';
import { Formik } from 'formik';
import Navigation from 'Services/Navigation';
import times, { TIMES_ARRAY } from './TIMES';
import { SafeAreaView, Text, TextInput, View } from 'react-native';
import { CheckBox } from 'react-native-elements';
import { translate } from 'i18n';
import messages from './messages';
import AppStyle from 'Theme/AppStyle';
import SelectDropdown from 'react-native-select-dropdown';

export default class extends React.Component {
  handleContinue() {
    Navigation.navigate('Setup');
  }

  render() {
    return (
      <Container>
        <Header title={translate(
          messages.marketingEmail.scope,
          messages.marketingEmail.options
        )} />

        <Formik
          onSubmit={this.handleContinue}
          enableReinitialize
          initialValues={{
            withdraw_email: false,
            withdraw_notification_message:
              translate(
                messages.withdrawMessage.scope,
                messages.withdrawMessage.options
              ),
            withdraw_notification_subject:
              translate(
                messages.withdrawSubject.scope,
                messages.withdrawSubject.options
              ),

            refund_email: false,
            refund_notification_message:
                translate(
                  messages.refundMessage.scope,
                  messages.refundMessage.options
                ),
            refund_notification_subject:
              translate(
                messages.refundSubject.scope,
                messages.refundSubject.options
              ),

            reset_reminders: false,
            email_appointment_reminder_enable: true,
            email_appointment_reminder_time: times[38].value,
            email_appointment_reminder_message:
              translate(
                messages.reminderEmail.scope,
                messages.reminderEmail.options
              ),
            email_reminder_header_email: 'info@4dr.com',
            email_reminder_header_name: 'Office Clinic Software',
            email_reminder_days_before: '1',

            email_feedback_enable: true,
            email_feedback_time: times[38].value,
            email_birthday_enable: true,
            email_birthday_time: times[34].value,

            bdmessage: '',
            bd_subject: translate(
              messages.bdSubject.scope,
              messages.bdSubject.options
            ),
            bd_header_email: 'info@4dr.com',
            bd_header_name: 'Clinic Software',
            bd_days: '0',

            today_enabled: true,
            today_time: times[17].value,
            next_day: true,
            next_day_time: times[44].value,
            addit_email: '',

            daybook_1: true,
            daybook_2: false,
            daybook_3: false,
            daybook_4: false,
            daybook_5: false,
            daybook_6: false,

            daybook_7: true,
            daybook_8: true,
            daybook_9: true,

            treatments_cron: true,
            treatments_time: times[27].value,
            products_cron: true,
            products_time: times[29].value,

            xero: false,
            xero_time: times[8].value,

            gocardless: true,
            gocardless_time: times[24].value,

            tasks_cron: true,
            auto_cron: true,
          }}
          // validationSchema={validationSchema}
        >
          {({ handleChange, handleBlur, handleSubmit: formikSubmit, setFieldValue, values }) => (
            <>
              <Content>
                <Form>
                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientEmailNotify.scope,
                      messages.clientEmailNotify.options
                    )}
                    checked={values.withdraw_email}
                    onPress={() => setFieldValue('withdraw_email', !values.withdraw_email)}
                  />

                  <Text style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendEmail.scope,
                      messages.sendEmail.options
                    )}
                  </Text>

                  <Text style={AppStyle.title}>{translate(messages.clientNotifyTpl.scope, messages.clientNotifyTpl.options)}</Text>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('withdraw_notification_message')}
                    onBlur={handleBlur('withdraw_notification_message')}
                    value={values.withdraw_notification_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={(Platform.OS === 'ios' && 16) ? (20 * 16) : null}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientNotifyTplSubject.scope, messages.clientNotifyTplSubject.options)}</Text>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('withdraw_notification_subject')}
                    onBlur={handleBlur('withdraw_notification_subject')}
                    value={values.withdraw_notification_subject}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={(Platform.OS === 'ios' && 16) ? (20 * 16) : null}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientRefundEmail.scope,
                      messages.clientRefundEmail.options
                    )}
                    checked={values.refund_email}
                    onPress={() => setFieldValue('refund_email', !values.refund_email)}
                  />
                  <Text style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendEmailRefund.scope,
                      messages.sendEmailRefund.options
                    )}
                  </Text>

                  <Text style={AppStyle.title}>{translate(messages.clientRefundTplMessage.scope, messages.clientRefundTplMessage.options)}</Text>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('refund_notification_message')}
                    onBlur={handleBlur('refund_notification_message')}
                    value={values.refund_notification_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={(Platform.OS === 'ios' && 16) ? (20 * 16) : null}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientBalanceNotify.scope, messages.clientBalanceNotify.options)}</Text>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('refund_notification_subject')}
                    onBlur={handleBlur('refund_notification_subject')}
                    value={values.refund_notification_subject}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={(Platform.OS === 'ios' && 16) ? (20 * 16) : null}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.resetReminder.scope,
                      messages.resetReminder.options
                    )}
                    checked={values.reset_reminders}
                    onPress={() => setFieldValue('reset_reminders', !values.reset_reminders)}
                  />
                  <Text style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.appointmentMoved.scope,
                      messages.appointmentMoved.options
                    )}
                  </Text>

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.emailAppRemainder.scope,
                      messages.emailAppRemainder.options
                    )}
                    checked={values.email_appointment_reminder_enable}
                    onPress={() => setFieldValue('email_appointment_reminder_enable', !values.email_appointment_reminder_enable)}
                  />
                  <Text style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.appReminderEmailInterval.scope,
                      messages.appReminderEmailInterval.options
                    )}
                  </Text>

                  <Text style={AppStyle.title}>{translate(messages.clientEmailAppRemTime.scope, messages.clientEmailAppRemTime.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.email_appointment_reminder_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientEmailAppRemMes.scope, messages.clientEmailAppRemMes.options)}</Text>
                  <TextInput
                    style={AppStyle.multilineInput}
                    onChangeText={handleChange('refund_notification_subject')}
                    onBlur={handleBlur('refund_notification_subject')}
                    value={values.email_appointment_reminder_message}
                    multiline={true}
                    numberOfLines={Platform.OS === 'ios' ? null : 8}
                    minHeight={(Platform.OS === 'ios' && 16) ? (20 * 16) : null}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientAppRemEmailHeader.scope, messages.clientAppRemEmailHeader.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('email_reminder_header_email')}
                    onBlur={handleBlur('email_reminder_header_email')}
                    value={values.email_reminder_header_email}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientAppRemEmailHeader.scope, messages.clientAppRemEmailHeader.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('email_reminder_header_name')}
                    onBlur={handleBlur('email_reminder_header_name')}
                    value={values.email_reminder_header_name}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientEmailAppRemDay.scope, messages.clientEmailAppRemDay.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('email_reminder_days_before')}
                    onBlur={handleBlur('email_reminder_days_before')}
                    value={values.email_reminder_days_before}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientEmailAppFeed.scope,
                      messages.clientEmailAppFeed.options
                    )}
                    checked={values.email_feedback_enable}
                    onPress={() => setFieldValue('email_feedback_enable', !values.email_feedback_enable)}
                  />
                  <Text style={AppStyle.textNoteCheckbox}>
                    {translate(
                      messages.sendAppFeed.scope,
                      messages.sendAppFeed.options
                    )}
                  </Text>

                  <Text style={AppStyle.title}>{translate(messages.clientEmailAppFeedTime.scope, messages.clientEmailAppFeedTime.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.email_feedback_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.clientEmailBdNof.scope,
                      messages.clientEmailBdNof.options
                    )}
                    checked={values.email_birthday_enable}
                    onPress={() => setFieldValue('email_birthday_enable', !values.email_birthday_enable)}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientEmailBdNofTime.scope, messages.clientEmailBdNofTime.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.email_birthday_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientBdNofMess.scope, messages.clientBdNofMess.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bdmessage')}
                    onBlur={handleBlur('bdmessage')}
                    value={values.bdmessage}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientBdNofEmailSub.scope, messages.clientBdNofEmailSub.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bd_subject')}
                    onBlur={handleBlur('bd_subject')}
                    value={values.bd_subject}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientBdNofEmailHead.scope, messages.clientBdNofEmailHead.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bd_header_email')}
                    onBlur={handleBlur('bd_header_email')}
                    value={values.bd_header_email}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientBdNofEmailHeadName.scope, messages.clientBdNofEmailHeadName.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bd_header_name')}
                    onBlur={handleBlur('bd_header_name')}
                    value={values.bd_header_name}
                    placeholder={'Type here'}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientBdDayNof.scope, messages.clientBdDayNof.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('bd_days')}
                    onBlur={handleBlur('bd_days')}
                    value={values.bd_days}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.emailStaffToday.scope,
                      messages.emailStaffToday.options
                    )}
                    checked={values.today_enabled}
                    onPress={() => setFieldValue('today_enabled', !values.today_enabled)}
                  />

                  <View style={Styles.space} />

                  <Text style={AppStyle.title}>{translate(messages.emialstaffTodayApp.scope, messages.emialstaffTodayApp.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.today_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.emailStaffAppNextDay.scope,
                      messages.emailStaffAppNextDay.options
                    )}
                    checked={values.next_day}
                    onPress={() => setFieldValue('next_day', !values.next_day)}
                  />

                  <View style={Styles.space} />

                  <Text style={AppStyle.title}>{translate(messages.emailStaffAppAdditionalEmail.scope, messages.emailStaffAppAdditionalEmail.options)}</Text>
                  <TextInput
                    style={AppStyle.input}
                    onChangeText={handleChange('addit_email')}
                    onBlur={handleBlur('addit_email')}
                    value={values.addit_email}
                    placeholder={'Type here'}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookStaffEmailNof.scope,
                      messages.daybookStaffEmailNof.options
                    )}
                    checked={values.daybook_1}
                    onPress={() => setFieldValue('daybook_1', !values.daybook_1)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookStaffEmailNofApp.scope,
                      messages.daybookStaffEmailNofApp.options
                    )}
                    checked={values.daybook_2}
                    onPress={() => setFieldValue('daybook_2', !values.daybook_2)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookStaffEmailNofAppDuration.scope,
                      messages.daybookStaffEmailNofAppDuration.options
                    )}
                    checked={values.daybook_3}
                    onPress={() => setFieldValue('daybook_3', !values.daybook_3)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookStaffEmailNofAppRescheduled.scope,
                      messages.daybookStaffEmailNofAppRescheduled.options
                    )}
                    checked={values.daybook_4}
                    onPress={() => setFieldValue('daybook_4', !values.daybook_4)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookStaffEmailNofAppCanceled.scope,
                      messages.daybookStaffEmailNofAppCanceled.options
                    )}
                    checked={values.daybook_5}
                    onPress={() => setFieldValue('daybook_5', !values.daybook_5)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookStaffEmailNofClientArrived.scope,
                      messages.daybookStaffEmailNofClientArrived.options
                    )}
                    checked={values.daybook_6}
                    onPress={() => setFieldValue('daybook_6', !values.daybook_6)}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookClientEmailNofNewApp.scope,
                      messages.daybookClientEmailNofNewApp.options
                    )}
                    checked={values.daybook_7}
                    onPress={() => setFieldValue('daybook_7', !values.daybook_7)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookClientEmailNofAppRescheduled.scope,
                      messages.daybookClientEmailNofAppRescheduled.options
                    )}
                    checked={values.daybook_8}
                    onPress={() => setFieldValue('daybook_8', !values.daybook_8)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.daybookClientEmailNofAppCancelled.scope,
                      messages.daybookClientEmailNofAppCancelled.options
                    )}
                    checked={values.daybook_9}
                    onPress={() => setFieldValue('daybook_9', !values.daybook_9)}
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.marketingEmailMonthNofCRON.scope,
                      messages.marketingEmailMonthNofCRON.options
                    )}
                    checked={values.treatments_cron}
                    onPress={() => setFieldValue('treatments_cron', !values.treatments_cron)}
                  />

                  <Text style={AppStyle.title}>{translate(messages.clientEmailAppFeedTime.scope, messages.clientEmailAppFeedTime.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.email_feedback_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <Text style={AppStyle.title}>{translate(messages.marketingEmailMonthProductsNofTime.scope, messages.marketingEmailMonthProductsNofTime.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.products_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.cronEn.scope,
                      messages.cronEn.options
                    )}
                    checked={values.xero}
                    onPress={() => setFieldValue('xero', !values.xero)}
                  />

                  <Text style={AppStyle.title}>{translate(messages.cronTime.scope, messages.cronTime.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.xero_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.goCardlessFailedPay.scope,
                      messages.goCardlessFailedPay.options
                    )}
                    checked={values.gocardless}
                    onPress={() => setFieldValue('gocardless', !values.gocardless)}
                  />

                  <Text style={AppStyle.title}>{translate(messages.goCardlessFailedPayCronTime.scope, messages.goCardlessFailedPayCronTime.options)}</Text>
                  <SelectDropdown
                    buttonStyle={AppStyle.selectDropdown}
                    buttonTextStyle={AppStyle.selectDropdownText}
                    data={TIMES_ARRAY}
                    onSelect={(selectedItem) => values.gocardless_time = selectedItem }
                    buttonTextAfterSelection={(selectedItem) => selectedItem }
                    rowTextForSelection={(item) => item }
                  />

                  <View style={Styles.hr} />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.taskReminderCronEn.scope,
                      messages.taskReminderCronEn.options
                    )}
                    checked={values.tasks_cron}
                    onPress={() => setFieldValue('tasks_cron', !values.tasks_cron)}
                  />

                  <CheckBox
                    containerStyle={AppStyle.checkBoxContainer}
                    textStyle={AppStyle.checkBoxText}
                    title={translate(
                      messages.marketingAutoCronEn.scope,
                      messages.marketingAutoCronEn.options
                    )}
                    checked={values.auto_cron}
                    onPress={() => setFieldValue('auto_cron', !values.auto_cron)}
                  />
                </Form>
              </Content>

              <SafeAreaView>
                <FooterButton
                  primaryTitle={translate(
                    messages.save.scope,
                    messages.save.options
                  )}
                  primaryOnPress={formikSubmit}
                  isShowingSecondary
                  secondaryTitle={translate(
                    messages.cancel.scope,
                    messages.cancel.options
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
