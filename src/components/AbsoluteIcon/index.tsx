import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import IconComponent from 'components/IconComponent/IconComponent';
import useTheme from 'hooks/useTheme';
const AbsoluteIcon: React.FC<IAbsoluteIconProps> = ({ name, onPress }) => {
  const styles = makeStyles();
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.icon} onPress={onPress}>
        <IconComponent
          iconSet="FontAwesome5"
          name={name || 'plus'}
          size={25}
          color={'white'}
        />
      </TouchableOpacity>
    </View>
  );
};
const makeStyles = makeStyleSheet((theme) => ({
  container: {
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  icon: {
    width: 56,
    height: 56,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
  },
}));
export interface IAbsoluteIconProps {
  name: string;
  onPress: () => void;
}
export default AbsoluteIcon;
