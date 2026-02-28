// ChatApp/src/components/shared/Input.tsx

import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { height } from '../../constants';
import globalStyles from '../../styles/global';
import { Description } from '../typography';

interface IProps {
    placeholder: string;
    secure?: boolean;
    label: string;
    editable?: boolean;
    showLabel?: boolean;
    value?: string;
    onChangeText?: (text: string) => void;
}

const Input = ({ 
  placeholder, 
  secure = false, 
  label, 
  editable = true, 
  showLabel = false, 
  value, 
  onChangeText 
}: IProps): JSX.Element => {
  const theme = useTheme();
  const styles = makeStyles(theme.colors);
  const [focused, setFocused] = useState(false);

  // Оставляем внутренний стейт как fallback, если пропсы не переданы
  const [internalText, setInternalText] = useState('');
  const isControlled = value !== undefined && onChangeText !== undefined;

  return (
    <View style={styles.container}>
      {showLabel && (
        <View style={[styles.description, globalStyles.rcfs]}>
          <Description>{label}</Description> 
        </View>
      )}
      <TextInput
        placeholder={placeholder}
        value={isControlled ? value : internalText}
        secureTextEntry={secure}
        editable={editable}
        onChangeText={isControlled ? onChangeText : setInternalText}
        onFocus={() => setFocused(true)}
        onEndEditing={() => setFocused(false)}
        style={[styles.input, focused && { borderBottomColor: 'orange', borderBottomWidth: 2 }]} 
      />
    </View>
  );
};

const makeStyles = (colors: any) => StyleSheet.create({
  container: {
    marginBottom: height * 0.02,
  },
  description: {
    height: height * 0.03,
    marginBottom: 5,
  },
  input: {
    backgroundColor: colors.surface,
    height: height * 0.065,
    paddingLeft: 10,
    borderBottomWidth: 0.5,
    paddingVertical: 0,
    borderBottomColor: colors.backdrop,
  },
});

export default Input;