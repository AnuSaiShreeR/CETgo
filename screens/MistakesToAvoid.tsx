import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  FlatList,
  Dimensions
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Card from '../components/Card';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';
import { Feather } from '@expo/vector-icons';

// Import data
import mistakesData from '../data/mistakes.json';

type MistakesToAvoidProps = {
  navigation: StackNavigationProp<RootStackParamList, 'MistakesToAvoid'>;
};

const { width } = Dimensions.get('window');
const cardWidth = width - (SPACING.lg * 2);

const MistakesToAvoid: React.FC<MistakesToAvoidProps> = ({ navigation }) => {
  const renderMistakeCard = ({ item, index }: { item: any, index: number }) => {
    return (
      <Card variant="elevated" style={styles.mistakeCard}>
        <View style={styles.mistakeNumber}>
          <Text style={styles.mistakeNumberText}>{index + 1}</Text>
        </View>
        
        <View style={styles.iconContainer}>
          <Feather name={item.icon as any} size={32} color={COLORS.primary} />
        </View>
        
        <Text style={styles.mistakeTitle}>{item.title}</Text>
        <Text style={styles.mistakeDescription}>{item.description}</Text>
      </Card>
    );
  };

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>Mistakes to Avoid</Text>
        <Text style={styles.subHeaderText}>
          Common pitfalls when choosing engineering colleges
        </Text>
      </View>
      
      <FlatList
        data={mistakesData}
        renderItem={renderMistakeCard}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
      
      <View style={styles.additionalInfo}>
        <Text style={styles.additionalInfoTitle}>
          Remember:
        </Text>
        <Text style={styles.additionalInfoText}>
          The right college choice should balance your academic interests, career goals,
          and practical considerations like location and fees. Take your time to
          research thoroughly and make an informed decision.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
  headerContainer: {
    marginBottom: SPACING.lg,
  },
  headerText: {
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  subHeaderText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
    marginBottom: SPACING.lg,
  },
  mistakeCard: {
    marginBottom: SPACING.lg,
    padding: SPACING.lg,
    position: 'relative',
    width: cardWidth,
  },
  mistakeNumber: {
    position: 'absolute',
    top: SPACING.md,
    right: SPACING.md,
    backgroundColor: COLORS.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mistakeNumberText: {
    color: COLORS.cardBackground,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: 'bold',
  },
  iconContainer: {
    marginBottom: SPACING.md,
  },
  mistakeTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.sm,
  },
  mistakeDescription: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
    lineHeight: 22,
  },
  additionalInfo: {
    backgroundColor: '#EFF6FF',
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.md,
  },
  additionalInfoTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  additionalInfoText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
    lineHeight: 22,
  },
});

export default MistakesToAvoid;
