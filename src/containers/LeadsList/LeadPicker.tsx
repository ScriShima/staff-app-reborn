import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import { ICurrentLead } from 'containers/currentBooking/slice/types';
import useLeadsListSlise from './slice';
import { useDispatch, useSelector } from 'react-redux';
import { selectLoading } from './slice/selectors';
import {
  getLeadsAction,
  getLeadsSearchAction,
  setSelectedLeadAction,
} from './slice/actions';
import { FormattedMessage } from 'components/FormattedMessage';
import messages from './messages';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import LeadCardComponent from './components/LeadCard';
import useTheme from 'hooks/useTheme';
import IconComponent from 'components/IconComponent/IconComponent';
import { BottomSheet } from 'components/BottomSheet';
import SearchComponent from './components/SearchComponent';
import LeadsListComponent from './components/LeadsListComponent';

const LeadListPickerContainer: React.FC<ILeadListPickerContainerProps> = ({
  onLeadSelected,
  selectedLead,
  noHeader,
}) => {
  useLeadsListSlise();
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = makeStyles();
  const [leadListVisible, setLeadListVisible] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [listView, setListView] = useState(true);
  const loading = useSelector(selectLoading);
  const lead = selectedLead;
  const {
    id = null,
    avatar = null,
    name = null,
    surname = null,
    phone = null,
    email = null,
  } = lead || {
    id: null,
    avatar: null,
    name: null,
    surname: null,
    phone: null,
    email: null,
  };

  useEffect(() => {
    dispatch(setSelectedLeadAction(null));
    dispatch(getLeadsAction({ limit: 100 }));
  }, []);

  const handleSearch = () => {
    if (keyword === '') {
      dispatch(getLeadsAction({ limit: 100 }));
    } else {
      dispatch(
        getLeadsSearchAction({
          firstPage: true,
          search: keyword,
        }),
      );
    }
  };

  return (
    <>
      <View>
        {!noHeader && (
          <FormattedMessage
            options={messages.lead.options}
            scope={messages.lead.scope}
            style={{ fontWeight: 'bold' }}
          />
        )}
        <TouchableOpacity
          onPress={() => {
            setLeadListVisible(true);
          }}
          style={styles.touchableOpacityStyle}>
          {id ? (
            <LeadCardComponent
              leadAvatar={avatar || ''}
              leadName={name || ''}
              leadSurname={surname || ''}
              leadEmail={email || ''}
              leadPhone={phone || ''}
              onPress={() => {
                setLeadListVisible(true);
              }}
            />
          ) : (
            <>
              <FormattedMessage
                style={{
                  color: theme.colors.info,
                  fontSize: theme.fontSizes.large,
                }}
                options={messages.selectLead.options}
                scope={messages.selectLead.scope}
              />
              <IconComponent
                iconSet="MaterialCommunityIcons"
                name={'chevron-down'}
                size={25}
                color={theme.colors.textColor}
              />
            </>
          )}
        </TouchableOpacity>
        <BottomSheet
          visible={leadListVisible}
          onBackButtonPress={() => {
            setLeadListVisible(!leadListVisible);
          }}
          onBackdropPress={() => {
            setLeadListVisible(!leadListVisible);
          }}>
          <View style={styles.bottomSheetView}>
            <SearchComponent
              value={keyword}
              onBlur={handleSearch}
              onChangeText={(text: any) => {
                setKeyword(text);
                if (text === '') {
                  dispatch(getLeadsAction({ limit: 100 }));
                }
              }}
              onFocus={() => setListView(false)}
              onEndEditing={() => setListView(true)}
            />
            <FormattedMessage
              options={messages.lead.options}
              scope={messages.lead.scope}
              style={{ fontWeight: 'bold', padding: theme.space.s }}
            />

            {loading ? (
              <ActivityIndicator
                size="large"
                color={theme.colors.primary}
                style={{ height: '100%', width: '100%' }}
              />
            ) : (
              <>
                {listView && (
                  <LeadsListComponent
                    keyword={keyword}
                    onLeadPress={(item: any) => {
                      setLeadListVisible(!leadListVisible);
                      const { id, avatar, name, surname, phone, email } = item;
                      onLeadSelected({
                        id,
                        avatar,
                        name,
                        surname,
                        phone,
                        email,
                      });
                    }}
                  />
                )}
              </>
            )}
          </View>
        </BottomSheet>
      </View>
    </>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  container: {
    width: '100%',
  },
  contactCard: {
    backgroundColor: theme.colors.background,
    borderColor: 'black',
  },
  touchableOpacityStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: 'grey',
    borderBottomWidth: 1,
    padding: 10,
  },
  bottomSheetView: {
    backgroundColor: theme.colors.background,
    paddingTop: theme.space.s,
    paddingBottom: theme.insets.bottom + theme.space.s,
    borderTopLeftRadius: theme.space.s,
    borderTopRightRadius: theme.space.s,
    maxHeight: theme.dimensions.height - 200,
  },
}));

export interface ILeadListPickerContainerProps {
  onLeadSelected: any;
  selectedLead?: ICurrentLead;
  noHeader?: boolean;
}

export default LeadListPickerContainer;
