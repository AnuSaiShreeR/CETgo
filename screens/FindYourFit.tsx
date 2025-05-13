import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import Dropdown from '../components/Dropdown';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';
import { Feather } from '@expo/vector-icons';

// Import data
import collegesData from '../data/colleges.json';
import branchesData from '../data/branches.json';
import categoriesData from '../data/categories.json';
import quotasData from '../data/quotas.json';
import cutoffData from '../data/cutoffData.json';

type FindYourFitProps = {
  navigation: StackNavigationProp<RootStackParamList, 'FindYourFit'>;
};

const FindYourFit: React.FC<FindYourFitProps> = ({ navigation }) => {
  const [kCETRank, setKCETRank] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [quotaId, setQuotaId] = useState<string | null>(null);
  const [branchId, setBranchId] = useState<string | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    rank: '',
    category: '',
    quota: '',
    branch: ''
  });

  const validateInputs = () => {
    let valid = true;
    const newErrors = { rank: '', category: '', quota: '', branch: '' };

    if (!kCETRank) {
      newErrors.rank = 'KCET Rank is required';
      valid = false;
    } else if (isNaN(Number(kCETRank)) || Number(kCETRank) <= 0) {
      newErrors.rank = 'Please enter a valid rank';
      valid = false;
    }

    if (!categoryId) {
      newErrors.category = 'Category is required';
      valid = false;
    }

    if (!quotaId) {
      newErrors.quota = 'Quota is required';
      valid = false;
    }

    if (!branchId) {
      newErrors.branch = 'Preferred branch is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const findColleges = () => {
    if (!validateInputs()) return;

    setIsLoading(true);
    setResults([]);

    // Simulate API delay
    setTimeout(() => {
      const rank = Number(kCETRank);
      const possibleColleges = [];

      // Find all colleges that offer the selected branch
      for (let college of collegesData) {
        const matchingCutoff = cutoffData.find(
          cutoff => 
            cutoff.collegeId === college.id &&
            cutoff.branchId === branchId &&
            cutoff.categoryId === categoryId &&
            cutoff.quotaId === quotaId
        );

        if (matchingCutoff) {
          possibleColleges.push({
            college: college,
            cutoffRank: matchingCutoff.cutoffRank,
            eligible: rank <= matchingCutoff.cutoffRank
          });
        }
      }

      // Sort by cutoff rank (lower is better)
      possibleColleges.sort((a, b) => a.cutoffRank - b.cutoffRank);
      
      // Take top 5 or fewer
      const topColleges = possibleColleges.slice(0, 5);
      
      setResults(topColleges);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.headerText}>Find Your Fit</Text>
        <Text style={styles.subHeaderText}>
          Enter your details to find the best colleges for your preferred branch
        </Text>
        
        <Card variant="elevated" style={styles.formCard}>
          <Input
            label="KCET Rank"
            placeholder="Enter your rank"
            keyboardType="number-pad"
            value={kCETRank}
            onChangeText={setKCETRank}
            leftIcon="award"
            error={errors.rank}
          />
          
          <Dropdown
            label="Category"
            placeholder="Select your category"
            options={categoriesData.map(category => ({
              label: category.name,
              value: category.id,
            }))}
            value={categoryId}
            onValueChange={setCategoryId}
            error={errors.category}
          />
          
          <Dropdown
            label="Quota"
            placeholder="Select your quota"
            options={quotasData.map(quota => ({
              label: quota.name,
              value: quota.id,
            }))}
            value={quotaId}
            onValueChange={setQuotaId}
            error={errors.quota}
          />
          
          <Dropdown
            label="Preferred Branch"
            placeholder="Select your preferred branch"
            options={branchesData.map(branch => ({
              label: branch.name,
              value: branch.id,
            }))}
            value={branchId}
            onValueChange={setBranchId}
            error={errors.branch}
          />
          
          <Button
            title="Submit"
            onPress={findColleges}
            isLoading={isLoading}
            style={styles.submitButton}
          />
        </Card>
        
        {results.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              Top Colleges for Your Selection
            </Text>
            
            {results.map((item, index) => {
              const selectedBranch = branchesData.find(b => b.id === branchId);
              
              return (
                <Card 
                  key={index} 
                  variant="outline" 
                  style={[
                    styles.resultCard,
                    item.eligible ? styles.eligibleCard : styles.ineligibleCard
                  ]}
                >
                  <View style={styles.resultCardContent}>
                    <View style={styles.resultCardHeader}>
                      <Text style={styles.collegeName}>
                        {index + 1}. {item.college.name}
                      </Text>
                      <View style={styles.resultBadge}>
                        <Text style={styles.resultBadgeText}>
                          {item.eligible ? 'Eligible' : 'Not Eligible'}
                        </Text>
                      </View>
                    </View>
                    
                    <Text style={styles.branchName}>
                      Branch: {selectedBranch?.name}
                    </Text>
                    
                    <Text style={styles.cutoffText}>
                      Last Year's Cutoff Rank: {item.cutoffRank}
                    </Text>
                    
                    <Text style={styles.eligibilityText}>
                      {item.eligible
                        ? `Your rank (${kCETRank}) is within the cutoff range.`
                        : `Your rank (${kCETRank}) is higher than the required cutoff.`
                      }
                    </Text>
                  </View>
                </Card>
              );
            })}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.xl,
    paddingBottom: SPACING.xxl,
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
  formCard: {
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  submitButton: {
    marginTop: SPACING.md,
  },
  resultsContainer: {
    marginTop: SPACING.md,
  },
  resultsTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },
  resultCard: {
    marginBottom: SPACING.md,
    padding: 0,
    overflow: 'hidden',
  },
  eligibleCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
  },
  ineligibleCard: {
    borderLeftWidth: 4,
    borderLeftColor: COLORS.error,
  },
  resultCardContent: {
    padding: SPACING.md,
  },
  resultCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  collegeName: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.textDark,
    flex: 1,
  },
  resultBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.sm,
  },
  resultBadgeText: {
    color: COLORS.cardBackground,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: 'bold',
  },
  branchName: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  cutoffText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  eligibilityText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontStyle: 'italic',
    color: COLORS.textLight,
  },
});

export default FindYourFit;
