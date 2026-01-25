// 
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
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

  // dynamic border color: grey when empty, black when selected
  const borderColor = value ? COLORS.border : COLORS.grey;

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.inputContainer,
          { borderColor },            // override static grey border
          isFocused && { borderColor: COLORS.border },
          error && { borderColor: COLORS.error },
          disabled && styles.disabled,
        ]}
      >
        <RNPickerSelect
          onValueChange={onValueChange}
          items={options}
          value={value}
          placeholder={{ label: placeholder, value: null }}
          useNativeAndroidPickerStyle={false}
          style={{
            inputIOS: styles.input,
            inputAndroid: styles.input,
            placeholder: styles.placeholder,
          }}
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
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.cardBackground,
    height: 48,
    justifyContent: 'center',
  },
  input: {
    fontSize: TYPOGRAPHY.fontSize.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    color: COLORS.textDark,
  },
  placeholder: {
    color: COLORS.textLight,
  },
  icon: {
  position: 'absolute',
  right: SPACING.sm * 0.5,  
  top: SPACING.xs,        
  padding: SPACING.xs,    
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