import { SafeAreaView, View, useWindowDimensions } from 'react-native';
import React from 'react';
import { BottomSheet } from 'components/BottomSheet';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';
import Separator from 'components/Separator';
import RenderHTML from 'react-native-render-html';
import { RoundButton } from 'components/RoundButton';

const ViewSection: React.FC<IViewSection> = ({
  viewInfo,
  setViewInfo,
  title,
  date,
  content,
}) => {
  const { width } = useWindowDimensions();

  const theme = useTheme();

  return (
    <BottomSheet
      visible={viewInfo}
      onBackButtonPress={() => {
        setViewInfo(false);
      }}
      onBackdropPress={() => {
        setViewInfo(false);
      }}>
      <SafeAreaView
        style={{
          backgroundColor: theme.colors.background,
          flex: 1,
          padding: 20,
          width: '100%',
          alignSelf: 'center',
        }}>
        <View
          style={{
            padding: theme.space.s,
            backgroundColor: theme.colors.background,
            ...theme.defaultShadow,
            borderRadius: theme.space.s,
            marginBottom: theme.space.s,
          }}>
          <View
            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <CustomText style={{}}>{title}</CustomText>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <CustomText style={{ marginRight: 5 }}>{date}</CustomText>
            </View>
          </View>
          <Separator />
          <RenderHTML
            contentWidth={width * 0.9}
            source={{
              html: content,
            }}
          />
        </View>
        <View style={{ justifyContent: 'flex-end' }}>
          <RoundButton
            saveButton
            title="Close"
            style={{
              backgroundColor: theme.colors.primary,
              padding: theme.space.s,
              marginHorizontal: theme.space.s,
              marginTop: theme.space.xxs,
              marginBottom: theme.space.m,
            }}
            onPress={() => setViewInfo(false)}
          />
        </View>
      </SafeAreaView>
    </BottomSheet>
  );
};

export interface IViewSection {
  title: string;
  date: string;
  content: string;
  setViewInfo: (value: any) => void;
  viewInfo?: boolean;
}

export default ViewSection;
