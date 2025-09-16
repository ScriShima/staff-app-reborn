import Avatar from 'components/Avatar';
import CustomText from 'components/CustomText';
import useLocationSlice from 'containers/Locations/slice';
import { selectLocations } from 'containers/Locations/slice/selectors';
import useTheme from 'hooks/useTheme';
import React from 'react';
import { GestureResponderEvent } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { View } from 'react-native';
import { useSelector } from 'react-redux';

const StaffMemberComponent: React.FC<IStaffMemberComponentProps> = ({
  id,
  avatar,
  full_name,
  email,
  phone,
  salon,
  selected,
  onPressStaffMember,
}) => {
  const theme = useTheme();
  const getAvatarTitle = () => {
    if (!full_name) return '';
    const parts = full_name.split(' ');
    return parts.length > 1
      ? `${parts[0][0]}${parts[1][0]}`
      : `${parts[0][0]}${parts[0][1]}`;
  };

  const locations = useSelector(selectLocations);
  const locationTitle = locations.find((location) => location.id === salon);
  return (
    <TouchableOpacity
      style={[
        {
          flexDirection: 'row',
          paddingVertical: 5,
          marginHorizontal: theme.space.s,
          borderBottomColor: 'grey',
          borderBottomWidth: 1,
        },
        selected && {
          backgroundColor: theme.colors.primary + '30',
        },
      ]}
      onPress={onPressStaffMember}>
      {!!avatar && (
        <View style={{ justifyContent: 'center' }}>
          <Avatar
            uri={avatar.replace('getClientImage', 'getStaffImage')}
            title={getAvatarTitle()}
            style={{
              width: 50,
              height: 50,
              borderRadius: 50,
              resizeMode: 'cover',
            }}
          />
        </View>
      )}
      <View
        style={{
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: 12,
        }}>
        <CustomText
          style={{
            fontWeight: '600',
          }}>
          {full_name}
        </CustomText>
        {!!email && <CustomText>{email}</CustomText>}
        {!!phone && <CustomText>{phone}</CustomText>}
        {!!locationTitle?.title && (
          <CustomText>
            {'Location: '}
            {locationTitle?.title || ''}
          </CustomText>
        )}
      </View>
    </TouchableOpacity>
  );
};
export interface IStaffMemberComponentProps {
  id: string;
  avatar: string;
  full_name: string;
  email?: string;
  phone?: string;
  selected: boolean;
  salon?: string | undefined;
  onPressStaffMember: ((event: GestureResponderEvent) => void) | undefined;
}
export default StaffMemberComponent;
