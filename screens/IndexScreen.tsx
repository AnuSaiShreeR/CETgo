import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  SafeAreaView, 
  StatusBar,
  Dimensions,
  ImageBackground 
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Button from '../components/Button';
import { COLORS, SPACING, TYPOGRAPHY } from '../utils/theme';
import { Feather } from '@expo/vector-icons';

type IndexScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Index'>;
};

const { width, height } = Dimensions.get('window');

const IndexScreen: React.FC<IndexScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <View style={styles.imageFrame}>
            {/* Use SVG instead of image */}
            <Feather name="activity" size={60} color={COLORS.primary} />
            <Text style={styles.imageSubtitle}>CETgo</Text>
          </View>
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>Welcome to CETgo</Text>
          <Text style={styles.subtitle}>
            Your complete guide to engineering colleges and courses in Karnataka.
            Find the best fit for your KCET rank.
          </Text>
        </View>
        
        <View style={styles.buttonContainer}>
          <Button
            title="GET STARTED"
            onPress={() => navigation.navigate('Landing')}
            variant="primary"
            size="large"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  imageContainer: {
    height: height * 0.4,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageFrame: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: 20,
    backgroundColor: COLORS.cardBackground,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  imageSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: SPACING.md,
  },
  textContainer: {
    marginTop: SPACING.xxl,
    alignItems: 'center',
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxxl,
    fontWeight: 'bold',
    color: COLORS.textDark,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: SPACING.md,
    lineHeight: 22,
  },
  buttonContainer: {
    width: '100%',
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.lg,
  },
});

export default IndexScreen;
