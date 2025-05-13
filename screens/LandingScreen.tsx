import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  Image,
  Alert
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Button from '../components/Button';
import Card from '../components/Card';
import Dropdown from '../components/Dropdown';
import PieChart from '../components/PieChart';
import { COLORS, SPACING, TYPOGRAPHY, SHADOWS } from '../utils/theme';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

// Import data
import collegesData from '../data/colleges.json';
import seatDistributionData from '../data/seatDistribution.json';

type LandingScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Landing'>;
};

const LandingScreen: React.FC<LandingScreenProps> = ({ navigation }) => {
  const { isLoggedIn } = useAuth();
  const [selectedCollege, setSelectedCollege] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    if (selectedCollege) {
      const collegeDistribution = seatDistributionData.find(
        item => item.collegeId === selectedCollege
      );
      
      if (collegeDistribution) {
        const formattedData = collegeDistribution.data.map(item => ({
          value: item.percentage,
          svg: { fill: item.color },
          key: item.category,
          label: item.category
        }));
        
        setChartData(formattedData);
      } else {
        setChartData([]);
      }
    } else {
      setChartData([]);
    }
  }, [selectedCollege]);

  const handleFeatureCardPress = (screenName: keyof RootStackParamList, requiresAuth: boolean) => {
    if (requiresAuth && !isLoggedIn) {
      navigation.navigate('Login');
    } else {
      navigation.navigate(screenName);
    }
  };

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>
          Unlock your academic potential with CETgo
        </Text>
        <Text style={styles.subHeaderText}>
          Please Enter the seat distribution in Karnataka colleges!
        </Text>
      </View>
      
      {/* Seat Distribution Section */}
      <Card style={styles.seatDistributionCard} variant="elevated">
        <Text style={styles.sectionTitle}>Seat Distribution</Text>
        <Dropdown
          label="Select College"
          placeholder="Select a college"
          options={collegesData.map(college => ({
            label: college.name,
            value: college.id,
          }))}
          value={selectedCollege}
          onValueChange={(value) => setSelectedCollege(value)}
        />
        
        {chartData.length > 0 ? (
          <View style={styles.chartContainer}>
            <PieChart data={chartData} />
          </View>
        ) : (
          <View style={styles.emptyChartContainer}>
            <Text style={styles.emptyChartText}>
              Please select a college to view seat distribution
            </Text>
          </View>
        )}
      </Card>
      
      {/* Feature Cards */}
      <View style={styles.featuresContainer}>
        <TouchableOpacity 
          style={[styles.featureCard, isLoggedIn ? {} : styles.disabledCard]}
          onPress={() => handleFeatureCardPress('RoundOnePredictor', true)}
          activeOpacity={0.8}
        >
          <Card variant="elevated" style={styles.featureCardInner}>
            <Feather name="bar-chart-2" size={32} color={COLORS.primary} />
            <Text style={styles.featureTitle}>Round 1 Predictor</Text>
            <Text style={styles.featureDescription}>
              Enter your KCET rank and predict your college options
            </Text>
          </Card>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.featureCard, isLoggedIn ? {} : styles.disabledCard]}
          onPress={() => handleFeatureCardPress('FindYourFit', true)}
          activeOpacity={0.8}
        >
          <Card variant="elevated" style={styles.featureCardInner}>
            <Feather name="search" size={32} color={COLORS.primary} />
            <Text style={styles.featureTitle}>Find Your Fit</Text>
            <Text style={styles.featureDescription}>
              Discover the best colleges based on your preferences
            </Text>
          </Card>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.featureCard}
          onPress={() => handleFeatureCardPress('MistakesToAvoid', false)}
          activeOpacity={0.8}
        >
          <Card variant="elevated" style={styles.featureCardInner}>
            <Feather name="alert-octagon" size={32} color={COLORS.primary} />
            <Text style={styles.featureTitle}>Mistakes to Avoid</Text>
            <Text style={styles.featureDescription}>
              Common pitfalls during the college selection process
            </Text>
          </Card>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.featureCard}
          onPress={() => handleFeatureCardPress('TestApi', false)}
          activeOpacity={0.8}
        >
          <Card variant="elevated" style={styles.featureCardInner}>
            <Feather name="database" size={32} color={COLORS.primary} />
            <Text style={styles.featureTitle}>API Test</Text>
            <Text style={styles.featureDescription}>
              Test the database connection and view data from API
            </Text>
          </Card>
        </TouchableOpacity>
      </View>
      
      {/* Login Prompt Section */}
      {!isLoggedIn && (
        <View style={styles.loginPromptContainer}>
          <Text style={styles.loginPromptText}>
            Login to access all features including Round 1 Predictor and Find Your Fit
          </Text>
          <Button
            title="LOGIN"
            onPress={() => navigation.navigate('Login')}
            variant="primary"
            style={styles.loginPromptButton}
          />
        </View>
      )}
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
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  subHeaderText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
  },
  seatDistributionCard: {
    marginBottom: SPACING.xl,
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },
  chartContainer: {
    marginTop: SPACING.lg,
    alignItems: 'center',
  },
  emptyChartContainer: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: BORDER_RADIUS.lg,
    marginTop: SPACING.md,
  },
  emptyChartText: {
    color: COLORS.textLight,
    textAlign: 'center',
    paddingHorizontal: SPACING.lg,
  },
  featuresContainer: {
    marginBottom: SPACING.xl,
  },
  featureCard: {
    marginBottom: SPACING.lg,
  },
  featureCardInner: {
    padding: SPACING.lg,
  },
  featureTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  featureDescription: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  disabledCard: {
    opacity: 0.7,
  },
  loginPromptContainer: {
    padding: SPACING.lg,
    backgroundColor: '#EFF6FF',
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  loginPromptText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 22,
  },
  loginPromptButton: {
    width: '80%',
  },
});

// Adding missing BORDER_RADIUS constant
const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 9999,
};

export default LandingScreen;
