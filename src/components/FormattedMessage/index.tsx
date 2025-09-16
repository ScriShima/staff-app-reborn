import React from 'react';
import { TextProps } from 'react-native';

import * as i18n from 'i18n';
import { createSelector } from 'reselect';
import { makeSelectLocale } from 'providers/LanguageProvider/selectors';
import { useSelector } from 'react-redux';

import { makeStyleSheet } from 'theme/makeStyleSheet';
import JSONTree from 'react-native-json-tree';
import CustomText from 'components/CustomText';

export const stateSelector = createSelector(makeSelectLocale(), (locale) => ({
  locale,
}));

const FormattedMessage: React.FC<IFormattedMessageProps> = (props) => {
  const { scope, options, ...textProps } = props;
  const styles = useStyles();

  const { locale } = useSelector(stateSelector);

  return (
    <>
      {/* <JSONTree hideRoot data={{ scope, options }} /> */}
      <CustomText {...textProps} style={[styles.container, textProps.style]}>
        {i18n.t(scope, { locale, ...options })}
      </CustomText>
    </>
  );
};

const useStyles = makeStyleSheet((theme) => ({
  container: { color: theme.colors.text?.primary },
}));

export interface IFormattedMessageProps extends TextProps {
  scope: string | null;
  options?: Object;
}

export { FormattedMessage };
