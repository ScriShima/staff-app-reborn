import { View, TouchableOpacity, useWindowDimensions } from 'react-native';
import React, { useState } from 'react';
import Separator from 'components/Separator';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';
import RenderHtml from 'react-native-render-html';
import IconComponent from 'components/IconComponent/IconComponent';
import { useDispatch } from 'react-redux';
import ViewSection from '../ViewSection';
import DeleteSection from '../DeleteSection';

type IContactCardProps = {
  item: {
    staff_nickname: string;
    date_added: string;
    content: string;
  };
  title: string;
  date: string;
  content: string;
  setCount: (value: any) => void;
  disabled?: boolean;
  onPress?: () => void;
};

export default function ContactCard({
  item,
  onPress,
  setCount,
  title,
  date,
  content,
  handleDelete,
}: IContactCardProps) {
  //   const { staff_nickname, date_added, content } = item;
  const { width } = useWindowDimensions();

  const theme = useTheme();
  const dispatch = useDispatch();
  const [viewInfo, setViewInfo] = useState(false);
  const [viewDelete, setViewDelete] = useState(false);

  return (
    <>
      <View
        style={{
          padding: theme.space.s,
          backgroundColor: theme.colors.background,
          ...theme.defaultShadow,
          borderRadius: theme.space.s,
          marginBottom: theme.space.s,
        }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
          <View style={{ flex: 1 }}>
            <CustomText>{title}</CustomText>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
            <CustomText style={{ marginRight: 5 }}>{date}</CustomText>
            <TouchableOpacity onPress={() => setViewInfo(true)}>
              <IconComponent
                style={{ marginHorizontal: 5 }}
                iconSet="Entypo"
                name="eye"
                size={25}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onPress(item)}>
              <IconComponent
                style={{ marginHorizontal: 5 }}
                iconSet="Entypo"
                name="pencil"
                size={25}
                color={theme.colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setViewDelete(true)}>
              <IconComponent
                style={{ marginHorizontal: 5 }}
                iconSet="FontAwesome"
                name="trash-o"
                size={25}
                color={'red'}
              />
            </TouchableOpacity>
          </View>
        </View>
        <Separator />
        <RenderHtml
          contentWidth={width * 0.9}
          source={{
            html: content,
          }}
        />
        <ViewSection
          viewInfo={viewInfo}
          setViewInfo={setViewInfo}
          title={title}
          date={date}
          content={content}
        />
        <DeleteSection
          viewDelete={viewDelete}
          setViewDelete={setViewDelete}
          handleDelete={handleDelete}
        />
      </View>
    </>
  );
}
