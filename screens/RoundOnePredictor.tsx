import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  Alert,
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

type RoundOnePredictorProps = {
  navigation: StackNavigationProp<RootStackParamList, 'RoundOnePredictor'>;
};

const RoundOnePredictor: React.FC<RoundOnePredictorProps> = ({ navigation }) => {
  const [kCETRank, setKCETRank] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [quotaId, setQuotaId] = useState<string | null>(null);
  const [preferencesList, setPreferencesList] = useState([
    { collegeId: null, branchId: null },
    { collegeId: null, branchId: null },
    { collegeId: null, branchId: null }
  ]);
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    rank: '',
    category: '',
    quota: '',
    preferences: ''
  });

  const updatePreference = (index: number, field: 'collegeId' | 'branchId', value: string | null) => {
    const updatedPreferences = [...preferencesList];
    updatedPreferences[index] = {
      ...updatedPreferences[index],
      [field]: value
    };
    setPreferencesList(updatedPreferences);
  };

  const validateInputs = () => {
    let valid = true;
    const newErrors = { rank: '', category: '', quota: '', preferences: '' };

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

    const hasPreference = preferencesList.some(
      pref => pref.collegeId && pref.branchId
    );
    
    if (!hasPreference) {
      newErrors.preferences = 'At least one preference is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const predictCollege = () => {
    if (!validateInputs()) return;

    setIsLoading(true);
    setResult(null);

    // Simulate API delay
    setTimeout(() => {
      const rank = Number(kCETRank);
      const possibleOptions = [];

      for (let pref of preferencesList) {
        if (pref.collegeId && pref.branchId) {
          const matchingCutoff = cutoffData.find(
            cutoff => 
              cutoff.collegeId === pref.collegeId &&
              cutoff.branchId === pref.branchId &&
              cutoff.categoryId === categoryId &&
              cutoff.quotaId === quotaId
          );

          if (matchingCutoff && rank <= matchingCutoff.cutoffRank) {
            const college = collegesData.find(c => c.id === pref.collegeId);
            const branch = branchesData.find(b => b.id === pref.branchId);
            
            possibleOptions.push({
              collegeName: college?.name,
              branchName: branch?.name,
              cutoffRank: matchingCutoff.cutoffRank
            });
          }
        }
      }

      if (possibleOptions.length > 0) {
        // Sort by cutoff rank (lower is better)
        possibleOptions.sort((a, b) => a.cutoffRank - b.cutoffRank);
        const bestOption = possibleOptions[0];
        
        setResult(
          `Based on your rank of ${rank}, you're likely to get admission in ${bestOption.collegeName} for ${bestOption.branchName} (Last year's cutoff: ${bestOption.cutoffRank})`
        );
      } else {
        setResult(
          `Based on your rank of ${rank}, none of your preferences match the cutoff criteria. Please consider other colleges or branches.`
        );
      }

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
        <Text style={styles.headerText}>Round 1 Predictor</Text>
        <Text style={styles.subHeaderText}>
          Enter your details below to predict your admission chances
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
          
          <View style={styles.preferencesContainer}>
            <Text style={styles.preferencesTitle}>
              College Preferences (in order)
            </Text>
            
            {errors.preferences ? (
              <Text style={styles.errorText}>{errors.preferences}</Text>
            ) : null}
            
            {preferencesList.map((pref, index) => (
              <View key={index} style={styles.preferenceItem}>
                <Text style={styles.preferenceLabel}>Preference {index + 1}</Text>
                <View style={styles.preferenceDropdowns}>
                  <View style={styles.dropdownContainer}>
                    <Dropdown
                      placeholder="College"
                      options={collegesData.map(college => ({
                        label: college.name,
                        value: college.id,
                      }))}
                      value={pref.collegeId}
                      onValueChange={(value) => updatePreference(index, 'collegeId', value)}
                    />
                  </View>
                  
                  <View style={styles.dropdownContainer}>
                    <Dropdown
                      placeholder="Branch"
                      options={branchesData.map(branch => ({
                        label: branch.name,
                        value: branch.id,
                      }))}
                      value={pref.branchId}
                      onValueChange={(value) => updatePreference(index, 'branchId', value)}
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>
          
          <Button
            title="Submit"
            onPress={predictCollege}
            isLoading={isLoading}
            style={styles.submitButton}
          />
          
          {result && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultTitle}>Prediction Result:</Text>
              <Text style={styles.resultText}>{result}</Text>
            </View>
          )}
        </Card>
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
  },
  preferencesContainer: {
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  preferencesTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },
  preferenceItem: {
    marginBottom: SPACING.md,
  },
  preferenceLabel: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  preferenceDropdowns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dropdownContainer: {
    width: '48%',
  },
  errorText: {
    color: COLORS.error,
    fontSize: TYPOGRAPHY.fontSize.sm,
    marginBottom: SPACING.md,
  },
  submitButton: {
    marginTop: SPACING.md,
  },
  resultContainer: {
    marginTop: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: '#E6F7FF',
    borderRadius: BORDER_RADIUS.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  resultTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  resultText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
    lineHeight: 22,
  },
});

export default RoundOnePredictor;
