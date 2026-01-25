// import React, { ReactNode } from 'react';
// import { View, StyleSheet, ViewStyle } from 'react-native';
// import { COLORS, BORDER_RADIUS, SHADOWS, SPACING } from '../utils/theme';

// interface CardProps {
//   children: ReactNode;
//   style?: ViewStyle;
//   variant?: 'default' | 'elevated' | 'outline';
//   onPress?: () => void;
// }

// const Card: React.FC<CardProps> = ({
//   children,
//   style,
//   variant = 'default',
//   onPress,
// }) => {
//   const getCardStyles = () => {
//     switch (variant) {
//       case 'elevated':
//         return [styles.card, styles.elevated, style];
//       case 'outline':
//         return [styles.card, styles.outline, style];
//       default:
//         return [styles.card, style];
//     }
//   };

//   return (
//     <View style={getCardStyles()}>
//       {children}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: COLORS.cardBackground,
//     borderRadius: BORDER_RADIUS.lg,
//     padding: SPACING.md,
//     width: '100%',
//   },
//   elevated: {
//     ...SHADOWS.medium,
//   },
//   outline: {
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
// });

// export default Card;
import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { COLORS, BORDER_RADIUS, SHADOWS, SPACING } from '../utils/theme';

interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'default' | 'elevated' | 'outline';
  onPress?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  style,
  variant = 'default',
  onPress,
}) => {
  const getCardStyles = (): StyleProp<ViewStyle> => {
    switch (variant) {
      case 'elevated':
        return [styles.card, styles.elevated, style];
      case 'outline':
        return [styles.card, styles.outline, style];
      default:
        return [styles.card, style];
    }
  };

  return (
    <View style={getCardStyles()}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.sm,
    width: '100%',
    borderWidth: 0,
  },
  
  outline: {
    borderWidth: 1,
    borderColor: COLORS.white,
    
  },
});

export default Card;