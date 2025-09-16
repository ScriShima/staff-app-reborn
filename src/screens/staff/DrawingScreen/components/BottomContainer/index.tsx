import { Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import IconComponent from 'components/IconComponent/IconComponent';
import { makeStyleSheet } from 'theme/makeStyleSheet';
import { RoundButton } from 'components/RoundButton';
import useTheme from 'hooks/useTheme';

const BottomContainer: React.FC<IBottomContainerProps> = ({
  paths,
  selectedNumber,
  decreaseSelectedNumber,
  increaseSelectedNumber,
  handleDelete,
  setModalOption,
  disabledEdit,
}) => {
  const styles = makeStyles();
  const theme = useTheme();
  return (
    <View style={styles.bottomContainer}>
      <RoundButton
        disabled={disabledEdit}
        saveButton={true}
        title={'Display'}
        style={[styles.button, { marginHorizontal: theme.space.xs }]}
        onPress={() => setModalOption('Display')}
      />
      <RoundButton
        disabled={disabledEdit}
        saveButton={true}
        title={'Chose Quantity'}
        style={styles.button}
        onPress={() => setModalOption('Quantity')}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <TouchableOpacity
          disabled={disabledEdit}
          onPress={() => decreaseSelectedNumber(0.1)}
          style={{
            flexDirection: 'row',
            paddingHorizontal: 5,
          }}>
          <IconComponent
            iconSet="AntDesign"
            name={'minuscircleo'}
            size={25}
            color={'black'}
          />
          <Text style={styles.quantityText}>0.1</Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={disabledEdit}
          onPress={() => decreaseSelectedNumber(1)}
          style={{
            flexDirection: 'row',
            paddingHorizontal: 5,
          }}>
          <IconComponent
            iconSet="AntDesign"
            name={'minuscircleo'}
            size={25}
            color={'black'}
          />
          <Text style={styles.quantityText}>1</Text>
        </TouchableOpacity>
        <View
          style={{
            alignItems: 'center',
          }}>
          <Text style={styles.quantityText}>Quantity</Text>
          <Text style={styles.quantityText}>
            {selectedNumber !== null ? paths[selectedNumber]?.size + ' ml' : ''}
          </Text>
        </View>
        <TouchableOpacity
          disabled={disabledEdit}
          onPress={() => increaseSelectedNumber(1)}
          style={{ marginHorizontal: 10, flexDirection: 'row' }}>
          <IconComponent
            iconSet="AntDesign"
            name={'pluscircleo'}
            size={25}
            color={'black'}
          />
          <Text style={styles.quantityText}>1</Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={disabledEdit}
          onPress={() => increaseSelectedNumber(0.1)}
          style={{ marginHorizontal: 10, flexDirection: 'row' }}>
          <IconComponent
            iconSet="AntDesign"
            name={'pluscircleo'}
            size={25}
            color={'black'}
          />
          <Text style={styles.quantityText}>0.1</Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled={disabledEdit}
          onPress={() => handleDelete()}
          style={{ paddingHorizontal: 5 }}>
          <IconComponent
            iconSet="AntDesign"
            name={'delete'}
            size={25}
            color={'black'}
          />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={disabledEdit}
          onPress={() => setModalOption('Eraser')}
          style={{ paddingLeft: 10 }}>
          <IconComponent
            iconSet="MaterialCommunityIcons"
            name={'eraser'}
            size={25}
            color={'black'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const makeStyles = makeStyleSheet((theme) => ({
  bottomContainer: {
    marginHorizontal: theme.space.s,
    alignItems: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  quantityText: {
    fontSize: theme.fontSizes.medium,
    color: 'black',
    marginHorizontal: theme.space.xs,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.space.xxs,
    paddingHorizontal: theme.space.xs,
  },
}));

export interface IBottomContainerProps {
  paths: any;
  selectedNumber: number | null;
  decreaseSelectedNumber: (value: any) => void;
  increaseSelectedNumber: (value: any) => void;
  handleDelete: () => void;
  setModalOption: (value: any) => void;
  disabledEdit: boolean;
}

export default BottomContainer;
