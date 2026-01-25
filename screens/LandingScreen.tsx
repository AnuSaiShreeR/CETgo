import React, { useState, useEffect } from 'react';
import { Linking } from 'react-native';

import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Button from '../components/Button';
import Card from '../components/Card';
import Dropdown from '../components/Dropdown';
import PieChart from '../components/PieChart';
import { COLORS, SPACING, TYPOGRAPHY } from '../utils/theme';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

// Import data
import collegesData from '../data/colleges.json';
import seatDistributionData from '../data/seatDistribution.json';
import round1predictor from '../assets/round1predictor.png';
import findyourfit from '../assets/findyourfit.png';
import mistakestoavoid from '../assets/mistakestoavoid.png';

type LandingScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Landing'>;
};

const LandingScreen: React.FC<LandingScreenProps> = ({ navigation }) => {
  const { isLoggedIn } = useAuth();
  const [selectedCollege, setSelectedCollege] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);

  const pieColors = ['#2f4157', '#c7d9e5', '#577c8e', '#f4efeb'];

  useEffect(() => {
    if (selectedCollege) {
      const collegeDistribution = seatDistributionData.find(
        item => item.collegeId === selectedCollege
      );
      if (collegeDistribution) {
        const formattedData = collegeDistribution.data.map((item, idx) => ({
          value: item.percentage,
          svg: { fill: pieColors[idx % pieColors.length] },
          key: item.category,
          label: item.category,
        }));
        setChartData(formattedData);
      } else {
        setChartData([]);
      }
    } else {
      setChartData([]);
    }
  }, [selectedCollege]);

  const handleFeatureCardPress = (
    screenName: keyof RootStackParamList,
    requiresAuth: boolean
  ) => {
    if (requiresAuth && !isLoggedIn) {
      navigation.navigate('Login');
    } else {
      navigation.navigate(screenName);
    }
  };

  const features = [
    {
      title: 'Find Your Fit',
      description: 'Discover the best colleges based on your preferences',
      icon: 'search',
      screen: 'FindYourFit',
      requiresLogin: true,
    },
    {
      title: 'Round 1 Predictor',
      description: 'Enter your KCET rank and predict your college options',
      icon: 'bar-chart-2',
      screen: 'RoundOnePredictor',
      requiresLogin: true,
    },
    {
      title: 'Mistakes to Avoid',
      description: 'Common pitfalls during the college selection process',
      icon: 'alert-octagon',
      screen: 'MistakesToAvoid',
      requiresLogin: false,
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header Box */}
      <View style={styles.headerBox}>
        <Text style={styles.headerText}>
          Unlock your academic potential with CETgo
        </Text>
        <View style={styles.promptContainer}>
          <Text style={styles.promptText}>
            Wanna know the seat distribution in each college?
          </Text>
        </View>
        <Dropdown
          label=""
          placeholder="Select College"
          options={collegesData.map(c => ({ label: c.name, value: c.id }))}
          value={selectedCollege}
          onValueChange={setSelectedCollege}
          style={styles.dropdown}
        />
        {chartData.length > 0 && (
          <View style={styles.inlineChartContainer}>
            <PieChart data={chartData} colors={pieColors} />
          </View>
        )}
      </View>

      {/* Feature Cards */}
      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <TouchableOpacity
            key={feature.title}
            style={[
              styles.featureCard,
              !isLoggedIn &&
                feature.requiresLogin &&
                !['Round 1 Predictor', 'Find Your Fit'].includes(
                  feature.title
                ) &&
                styles.disabledCard,
            ]}
            onPress={() =>
              handleFeatureCardPress(feature.screen, feature.requiresLogin)
            }
            activeOpacity={0.8}
          >
            <Card
              variant="elevated"
              style={[
                styles.featureCardInner,
                {
                  alignSelf:
                    index % 2 === 0 ? 'flex-start' : 'flex-end',
                  width: 250,
                  height: 180,
                },
              ]}
            >
              <Feather name={feature.icon} size={32} color="#000" />

              {/* Title in a boxed button */}
              <View style={styles.titleBox}>
                <Text style={[styles.featureTitle, { color: '#fff' }]}>
                  {feature.title}
                </Text>
              </View>

              <Text style={styles.featureDescription}>
                {feature.description}
              </Text>

              {/* Overlay images */}
              {feature.title === 'Round 1 Predictor' && (
  <Image
    source={round1predictor}
    style={
      index % 2 === 0
        ? styles.round1ImageLeft
        : styles.round1ImageRight
    }
    resizeMode="contain"
  />
)}
{feature.title === 'Find Your Fit' && (
  <Image
    source={findyourfit}
    style={
      index % 2 === 0
        ? styles.findYourFitImageLeft
        : styles.findYourFitImageRight
    }
    resizeMode="contain"
  />
)}

              {feature.title === 'Mistakes to Avoid' && (
                <Image
                  source={mistakestoavoid}
                  style={
                    index % 2 === 0
                      ? styles.mistakesToAvoidImageLeft
                      : styles.mistakesToAvoidImageRight
                  }
                  resizeMode="contain"
                />
              )}
            </Card>
          </TouchableOpacity>
        ))}
      </View>

      {/* Login Prompt */}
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

      {/* Visit Website Link */}
      <View style={styles.websiteLinkContainer}>
      <TouchableOpacity onPress={() => Linking.openURL('https://cetonline.karnataka.gov.in/kea/')}>
    <Text style={styles.websiteLinkText}>🌐 Visit KEA Official Website for Latest Updates</Text>
  </TouchableOpacity>
</View>


      {/* Contact Us */}
      <View style={styles.contactContainer}>
        <Text style={styles.contactTitle}>Need Help?</Text>
        <Text style={styles.contactText}>Contact Us</Text>
        <Text style={styles.contactText}>+91 3289435675</Text>
        <Text style={styles.contactText}>
          anuananya@gmail.com
        </Text>
      </View>
    </ScrollView>
  );
};

const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  round: 9999,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef0f6',
  },
  contentContainer: {
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  headerBox: {
    borderRadius: BORDER_RADIUS.xl,
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
  },
  headerText: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.md,
  },
  promptContainer: {
    backgroundColor: COLORS.landingpieprompt,
    borderWidth: 3,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.lg,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignSelf: 'flex-start',
    marginBottom: SPACING.md,
  },
  promptText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
    fontStyle: 'italic',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: COLORS.grey,
    borderRadius: BORDER_RADIUS.round,
    marginTop: SPACING.xs,
  },
  inlineChartContainer: {
    marginTop: SPACING.lg,
    alignItems: 'center',
    padding: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
  },
  featuresContainer: {
    marginBottom: SPACING.xl,
  },
  featureCard: {
    marginBottom: SPACING.lg,
  },
  featureCardInner: {
    padding: SPACING.lg,
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.lightblue,
    position: 'relative',
  },
  titleBox: {
    backgroundColor: COLORS.middleblue,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.md,
    alignSelf: 'flex-start',
    marginTop: SPACING.sm,
  },
  featureTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    margin: 0,
  },
  featureDescription: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
    lineHeight: 20,
    marginTop: SPACING.md,
  },
  round1ImageLeft: {
  position: 'absolute',
  top: 60,
  left: 260,
  width: 110,
  height: 110,
  borderRadius: 8,
  zIndex: 5,
},
round1ImageRight: {
  position: 'absolute',
  top: 60,
  right: 230,
  width: 115,
  height: 115,
  borderRadius: 8,
  zIndex: 5,
},
  round1Image: {
    position: 'absolute',
    top: 65,
    left: 210,
    width: 120,
    height: 120,
    borderRadius: 8,
    zIndex: 5,
  },
  findYourFitImageLeft: {
    position: 'absolute',
    top: 60,
    left: 205,
    width: 110,
    height: 110,
    borderRadius: 8,
    zIndex: 5,
  },
  findYourFitImageRight: {
    position: 'absolute',
    top: 60,
    right: 260,
    width: 120,
    height: 120,
    borderRadius: 8,
    zIndex: 5,
  },
  mistakesToAvoidImageLeft: {
    position: 'absolute',
    top: 50,
    left: 205,
    width: 130,
    height: 130,
    borderRadius: 8,
    zIndex: 5,
  },
  mistakesToAvoidImageRight: {
    position: 'absolute',
    top: 60,
    right: 260,
    width: 120,
    height: 120,
    borderRadius: 8,
    zIndex: 5,
  },
  disabledCard: {
    opacity: 0.6,
  },
  loginPromptContainer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.offwhite,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    borderWidth: 2,
    borderColor: COLORS.middleblue,
  },
  loginPromptText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: SPACING.md,
    lineHeight: 22,
  },
  loginPromptButton: {
    width: '85%',
  },

  websiteLinkContainer: {
  alignItems: 'center',
  marginBottom: SPACING.lg,
  marginLeft: SPACING.md,
},
websiteLinkText: {
  fontSize: TYPOGRAPHY.fontSize.md,
  color: COLORS.darkblue || '#007BFF',
  textDecorationLine: 'underline',
  fontWeight: 'bold',
},


  contactContainer: {
    padding: SPACING.md,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  contactTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.textDark,
    marginBottom: SPACING.xs,
  },
  contactText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
    marginBottom: 0.5,
  },
});

export default LandingScreen;