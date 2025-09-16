import React from 'react';
import PropTypes from 'prop-types';
import { TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import styles from './styles';
import messages from './messages';
import { FormattedMessage } from 'components/FormattedMessage';
import useTheme from 'hooks/useTheme';
import CustomText from 'components/CustomText';

function ConfirmationModal({
  isModalOpen,
  text,
  onCancel,
  onDelete,
}: {
  isModalOpen: boolean;
  text: string;
  onCancel: () => void;
  onDelete: () => void;
}) {
  const theme = useTheme();
  return (
    <Modal isVisible={isModalOpen}>
      <View style={styles.modalContent}>
        <CustomText style={styles.modalTitle}>{text}</CustomText>
        <View style={styles.modalButtonsContainer}>
          <TouchableOpacity style={styles.modalButtonCancel} onPress={onCancel}>
            <FormattedMessage
              style={{
                color: theme.colors.primary,
              }}
              {...messages.cancel}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.modalButtonDelete} onPress={onDelete}>
            <FormattedMessage
              style={{ color: theme.colors.info }}
              {...messages.delete}
            />
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

ConfirmationModal.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  text: PropTypes.string.isRequired,
  onCancel: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ConfirmationModal;
