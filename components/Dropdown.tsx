import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { COLORS, BORDER_RADIUS, SPACING, TYPOGRAPHY } from '../utils/theme';
import { Feather } from '@expo/vector-icons';

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps {
  label?: string;
  placeholder?: string;
  options: DropdownOption[];
  value: string | null;
  onValueChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({
  label,
  placeholder = 'Select an option',
  options,
  value,
  onValueChange,
  error,
  disabled = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.focused,
          error && styles.error,
          disabled && styles.disabled,
        ]}
      >
        <RNPickerSelect
          onValueChange={onValueChange}
          items={options}
          value={value}
          placeholder={{ label: placeholder, value: null }}
          style={{
            inputIOS: styles.input,
            inputAndroid: styles.input,
            placeholder: styles.placeholder,
          }}
          useNativeAndroidPickerStyle={false}
          Icon={() => (
            <Feather
              name="chevron-down"
              size={20}
              color={COLORS.textLight}
              style={styles.icon}
            />
          )}
          onOpen={() => setIsFocused(true)}
          onClose={() => setIsFocused(false)}
          disabled={disabled}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
    width: '100%',
  },
  label: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginBottom: SPACING.xs,
    color: COLORS.textDark,
    fontWeight: '500',
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.cardBackground,
    height: 48,
    justifyContent: 'center',
  },
  input: {
    fontSize: TYPOGRAPHY.fontSize.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: COLORS.text,
  },
  placeholder: {
    color: COLORS.textLight,
  },
  icon: {
    padding: SPACING.md,
    position: 'absolute',
    right: 0,
    top: 12,
  },
  focused: {
    borderColor: COLORS.primary,
  },
  error: {
    borderColor: COLORS.error,
  },
  errorText: {
    color: COLORS.error,
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginTop: SPACING.xs,
  },
  disabled: {
    backgroundColor: '#F5F5F5',
    opacity: 0.7,
  },
});

export default Dropdown;
