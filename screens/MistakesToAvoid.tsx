// screens/MistakesToAvoid.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Card from '../components/Card';
import MenuModal from '../components/MenuModal';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import mistakesData from '../data/mistakes.json';

type MistakesToAvoidProps = {
  navigation: StackNavigationProp<RootStackParamList, 'MistakesToAvoid'>;
};

const MistakesToAvoid: React.FC<MistakesToAvoidProps> = ({ navigation }) => {
  const { logout } = useAuth();
  const [menuVisible, setMenuVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);

  const renderMistakeCard = ({ item, index }: { item: any; index: number }) => {
    const bgColor = index % 2 === 0 ? COLORS.lightblue : COLORS.middleblue;
    return (
      <Card variant="elevated" style={[styles.mistakeCard, { backgroundColor: 'transparent' }]}>  
        <View style={[styles.innerCard, { backgroundColor: bgColor }]}>  
          <View style={styles.mistakeNumber}>
            <Text style={styles.mistakeNumberText}>{index + 1}</Text>
          </View>
          <View style={styles.iconContainer}>
            <Feather name={item.icon as any} size={32} color="#FF6F61" />
          </View>
          <Text style={styles.mistakeTitle}>{item.title}</Text>
          <Text style={styles.mistakeDescription}>{item.description}</Text>
        </View>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Feather name="menu" size={30} color={COLORS.darkblue} />
        </TouchableOpacity>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => navigation.navigate('Landing')}>
            <Feather name="home" size={30} color={COLORS.darkblue} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProfileVisible(true)}>
            <Feather name="user" size={30} color={COLORS.darkblue} />
          </TouchableOpacity>
        </View>
      </View>

      <MenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        actions={[
          { label: 'Round 1 Predictor', onPress: () => { setMenuVisible(false); navigation.navigate('RoundOnePredictor'); } },
          { label: 'Find Your Fit', onPress: () => navigation.navigate('FindYourFit') },
          { label: 'Contact Us', onPress: () => { setMenuVisible(false); navigation.navigate('Landing'); } },
        ]}
        position="left"
      />

            <MenuModal
  visible={profileVisible}
  onClose={() => setProfileVisible(false)}
  actions={[
    {
      label: 'Sign Out',
      onPress: () => {
        logout();                 // 1. Clear auth state
        navigation.replace('Login'); // 2. Navigate to login screen
      },
    },
  ]}
  position="right"
/>

      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Text style={styles.subHeaderText}>
            "Anyone who has never made a mistake has never tried anything new."
            {'\n'}— Albert Einstein
          </Text>
        </View>

        <FlatList
          data={mistakesData}
          renderItem={renderMistakeCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />

        <View style={styles.additionalInfo}>
          <Text style={styles.additionalInfoTitle}>Remember:</Text>
          <Text style={styles.additionalInfoText}>
            The right college choice should balance your academic interests, career goals,
            and practical considerations like location and fees. Take your time to
            research thoroughly and make an informed decision.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  headerBar: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: SPACING.lg, paddingBottom: 15, paddingTop: 5, backgroundColor: COLORS.white,
  },
  headerIcons: { flexDirection: 'row', gap: SPACING.md },
  contentContainer: {
    paddingHorizontal: SPACING.lg, paddingVertical: SPACING.xl, paddingBottom: SPACING.md,
  },
  headerContainer: { marginBottom: SPACING.lg },
  subHeaderText: {
    fontSize: TYPOGRAPHY.fontSize.md, color: COLORS.darkblue,
    marginBottom: SPACING.sm, marginTop: 1, paddingHorizontal: 10,
    fontWeight: 'bold', fontStyle: 'italic',
  },
  mistakeCard: { marginBottom: SPACING.lg, position: 'relative' },
  innerCard: { borderRadius: BORDER_RADIUS.lg, padding: SPACING.md, overflow: 'hidden' },
  mistakeNumber: {
    position: 'absolute', top: SPACING.md, right: SPACING.md,
    backgroundColor: COLORS.white, width: 28, height: 28, borderRadius: 14,
    justifyContent: 'center', alignItems: 'center',
  },
  mistakeNumberText: {
    color: '#FF6F61', fontSize: TYPOGRAPHY.fontSize.sm, fontWeight: 'bold',
  },
  iconContainer: { marginBottom: SPACING.md },
  mistakeTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg, fontWeight: 'bold', color: COLORS.textDark,
    marginBottom: SPACING.sm,
  },
  mistakeDescription: {
    fontSize: TYPOGRAPHY.fontSize.md, color: COLORS.textDark, lineHeight: 22,
  },
  additionalInfo: {
    backgroundColor: COLORS.offwhite, padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg, marginTop: SPACING.sm, marginBottom: 70,
  },
  additionalInfoTitle: {
    fontSize: TYPOGRAPHY.fontSize.md, fontWeight: 'bold', color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  additionalInfoText: {
    fontSize: TYPOGRAPHY.fontSize.md, color: COLORS.textDark, lineHeight: 22,
  },
});

export default MistakesToAvoid;