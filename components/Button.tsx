// 
import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps 
} from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING, TYPOGRAPHY } from '../utils/theme';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  isLoading = false,
  disabled = false,
  style,
  textStyle,
  ...props
}) => {
  const getButtonStyles = () => {
    let buttonStyle: ViewStyle = {};
    
    switch (variant) {
      case 'primary':
        buttonStyle = {
          backgroundColor: '#2F4157',    // ← new primary color
        };
        break;
      case 'secondary':
        buttonStyle = {
          backgroundColor: COLORS.background,
          borderWidth: 1,
          borderColor: COLORS.primary,
        };
        break;
      case 'outline':
        buttonStyle = {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: COLORS.primary,
        };
        break;
    }
    
    switch (size) {
      case 'small':
        buttonStyle = {
          ...buttonStyle,
          paddingVertical: SPACING.xs,
          paddingHorizontal: SPACING.md,
        };
        break;
      case 'medium':
        buttonStyle = {
          ...buttonStyle,
          paddingVertical: SPACING.md,
          paddingHorizontal: SPACING.lg,
        };
        break;
      case 'large':
        buttonStyle = {
          ...buttonStyle,
          paddingVertical: SPACING.lg,
          paddingHorizontal: SPACING.xl,
        };
        break;
    }
    
    if (disabled || isLoading) {
      buttonStyle.opacity = 0.7;
    }
    
    return buttonStyle;
  };
  
  const getTextStyles = () => {
    let textColorStyle: TextStyle = {};
    
    switch (variant) {
      case 'primary':
        textColorStyle = {
          color: '#FFFFFF',             // ← white text on the new primary button
        };
        break;
      case 'secondary':
      case 'outline':
        textColorStyle = {
          color: COLORS.primary,
        };
        break;
    }
    
    switch (size) {
      case 'small':
        textColorStyle = {
          ...textColorStyle,
          fontSize: TYPOGRAPHY.fontSize.sm,
        };
        break;
      case 'medium':
        textColorStyle = {
          ...textColorStyle,
          fontSize: TYPOGRAPHY.fontSize.md,
        };
        break;
      case 'large':
        textColorStyle = {
          ...textColorStyle,
          fontSize: TYPOGRAPHY.fontSize.lg,
        };
        break;
    }
    
    return textColorStyle;
  };
  
  return (
    <TouchableOpacity
      style={[styles.button, getButtonStyles(), style]}
      onPress={onPress}
      disabled={disabled || isLoading}
      activeOpacity={0.8}
      {...props}
    >
      {isLoading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'primary' ? '#FFFFFF' : COLORS.primary} 
        />
      ) : (
        <Text style={[styles.text, getTextStyles(), textStyle]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: BORDER_RADIUS.xl,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: '100%',
  },
  text: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Button;