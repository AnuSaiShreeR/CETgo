import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { COLORS, SPACING, TYPOGRAPHY } from '../utils/theme';
import { getCategories, getColleges, getBranches } from '../api';
import Card from '../components/Card';

type TestApiScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'TestApi'>;
};

const TestApiScreen: React.FC<TestApiScreenProps> = ({ navigation }) => {
  const [categories, setCategories] = useState<any[]>([]);
  const [colleges, setColleges] = useState<any[]>([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const categoriesData = await getCategories();
        const collegesData = await getColleges();
        const branchesData = await getBranches();

        setCategories(categoriesData);
        setColleges(collegesData);
        setBranches(branchesData);
        setError(null);
      } catch (err) {
        console.error('API fetch error:', err);
        setError('Failed to fetch data from API');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading data from API...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.errorSubtext}>Check the API server connection</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.headerText}>API Test Screen</Text>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.sectionTitle}>Categories ({categories.length})</Text>
        {categories.map((category) => (
          <View key={category.id} style={styles.item}>
            <Text style={styles.itemText}>
              {category.id}: {category.name}
            </Text>
          </View>
        ))}
      </Card>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.sectionTitle}>Colleges ({colleges.length})</Text>
        {colleges.slice(0, 5).map((college) => (
          <View key={college.id} style={styles.item}>
            <Text style={styles.itemText}>
              {college.id}: {college.name} ({college.code})
            </Text>
          </View>
        ))}
        {colleges.length > 5 && (
          <Text style={styles.moreText}>...and {colleges.length - 5} more</Text>
        )}
      </Card>

      <Card variant="elevated" style={styles.card}>
        <Text style={styles.sectionTitle}>Branches ({branches.length})</Text>
        {branches.slice(0, 5).map((branch) => (
          <View key={branch.id} style={styles.item}>
            <Text style={styles.itemText}>
              {branch.id}: {branch.name} ({branch.code})
            </Text>
          </View>
        ))}
        {branches.length > 5 && (
          <Text style={styles.moreText}>...and {branches.length - 5} more</Text>
        )}
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    padding: SPACING.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  loadingText: {
    marginTop: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  errorText: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    color: COLORS.error,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  errorSubtext: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  headerText: {
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.lg,
  },
  card: {
    marginBottom: SPACING.lg,
    padding: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.sm,
  },
  item: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  itemText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
  },
  moreText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
    fontStyle: 'italic',
  },
});

export default TestApiScreen;