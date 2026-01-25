// import React from 'react';
// import {
//   Modal,
//   View,
//   Text,
//   TouchableOpacity,
//   TouchableWithoutFeedback,
//   StyleSheet,
// } from 'react-native';
// import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';

// type MenuModalProps = {
//   visible: boolean;
//   onClose: () => void;
//   actions: { label: string; onPress: () => void }[];
// };

// const MenuModal: React.FC<MenuModalProps> = ({ visible, onClose, actions }) => (
//   <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
//     <TouchableWithoutFeedback onPress={onClose}>
//       <View style={styles.backdrop} />
//     </TouchableWithoutFeedback>

//     <View style={styles.menu}>
//       {actions.map(({ label, onPress }, i) => (
//         <TouchableOpacity
//           key={i}
//           style={styles.item}
//           onPress={() => {
//             onPress();
//             onClose();
//           }}
//         >
//           <Text style={styles.label}>{label}</Text>
//         </TouchableOpacity>
//       ))}
//       <TouchableOpacity style={styles.item} onPress={onClose}>
//         <Text style={[styles.label, { color: COLORS.error }]}>Cancel</Text>
//       </TouchableOpacity>
//     </View>
//   </Modal>
// );

// const styles = StyleSheet.create({
//   backdrop: {
//     flex: 1,
//     backgroundColor: '#00000050',
//   },
//   menu: {
//     position: 'absolute',
//     top: 60,
//     right: SPACING.lg,
//     backgroundColor: COLORS.cardBackground,
//     borderRadius: BORDER_RADIUS.md,
//     elevation: 5,
//     paddingVertical: SPACING.sm,
//   },
//   item: {
//     paddingHorizontal: SPACING.lg,
//     paddingVertical: SPACING.md,
//   },
//   label: {
//     fontSize: TYPOGRAPHY.fontSize.md,
//     color: COLORS.textDark,
//   },
// });

// export default MenuModal;


import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  StyleSheet,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';

type MenuModalProps = {
  visible: boolean;
  onClose: () => void;
  actions: { label: string; onPress: () => void }[];
  position?: 'left' | 'right';
};

const MenuModal: React.FC<MenuModalProps> = ({ visible, onClose, actions, position = 'right' }) => (
  <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
    <TouchableWithoutFeedback onPress={onClose}>
      <View style={styles.backdrop} />
    </TouchableWithoutFeedback>

    <View style={[styles.menu, position === 'left' ? styles.leftPosition : styles.rightPosition]}>
      {actions.map(({ label, onPress }, i) => (
        <TouchableOpacity
          key={i}
          style={styles.item}
          onPress={() => {
            onPress();
            onClose();
          }}
        >
          <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.item} onPress={onClose}>
        <Text style={[styles.label, { color: COLORS.error }]}>Cancel</Text>
      </TouchableOpacity>
    </View>
  </Modal>
);

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: '#00000050',
  },
  menu: {
    position: 'absolute',
    top: 60,
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.md,
    elevation: 5,
    paddingVertical: SPACING.sm,
  },
  leftPosition: {
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginTop: 80, // 👈 move down
  },
  rightPosition: {
    alignSelf: 'flex-end',
    marginRight: 20,
    marginTop: 80, // 👈 move down
  },

  item: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  label: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
  },
});

export default MenuModal;