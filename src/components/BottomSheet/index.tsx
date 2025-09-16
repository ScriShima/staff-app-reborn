import React from 'react';
import Modal, { ModalProps } from 'react-native-modal';

export interface BottomSheetProps extends Partial<ModalProps> {
  visible?: boolean;
}

type Props = {
  children: React.ReactChild | React.ReactChild[];
} & BottomSheetProps;

export function BottomSheet({
  children,
  visible = false,
  onBackButtonPress = () => {},
  onBackdropPress = () => {},
  ...props
}: Props) {
  return (
    <Modal
      isVisible={visible}
      onBackButtonPress={onBackButtonPress}
      onBackdropPress={onBackdropPress}
      style={{ justifyContent: 'flex-end', margin: 0 }}
      avoidKeyboard={false}
      {...props}>
      {children}
    </Modal>
  );
}
