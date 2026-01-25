// import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  SafeAreaView, 
  StatusBar,
  Dimensions
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Button from '../components/Button';
import { COLORS, SPACING, TYPOGRAPHY } from '../utils/theme';

// import your illustration here
import BuildingIllustration from '../assets/building.png';

type IndexScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Index'>;
};

const { width, height } = Dimensions.get('window');

const IndexScreen: React.FC<IndexScreenProps> = ({ navigation }) => (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="dark-content" />
    <View style={styles.content}>
      
      <View style={styles.imageContainer}>
        {/* Background polygon shapes */}
        <View style={styles.shapeMedium} />
        <View style={styles.shapeDark} />
        <View style={styles.shapeLight} />
        

        {/* Your building illustration */}
        <Image
          source={BuildingIllustration}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Welcome to CETgo</Text>
        <Text style={styles.subtitle}>
          your premier guide to top engineering colleges, tailored to your CET results for the best future choices!
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="GET STARTED"
          onPress={() => navigation.navigate('Landing')}
          variant="primary"
          size="medium"
        />
      </View>
    </View>
  </SafeAreaView>
);

const SHAPE_SIZE_LARGE = width * 0.65;
const SHAPE_SIZE_SMALL = width * 0.6;
const IMAGE_SHIFT = width * 0.1; // adjust this 0.05 → more or less shift

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background, // e.g. #F5F1EC
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  imageContainer: {
    width: width * 0.85,
    height: height * 0.4,
    marginBottom: SPACING.xl,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',   // make sure this is here if you ever absolute-position the image
  },
  
  shapeMedium: {
    position: 'absolute',
    width: SHAPE_SIZE_SMALL,
    height: SHAPE_SIZE_SMALL,
    backgroundColor: '#577C8E', // darker blue
    borderRadius: 20,
    transform: [{ rotate: '30deg' }],
    bottom: SHAPE_SIZE_LARGE * 0.2,
    right: SHAPE_SIZE_LARGE * 0.22,
  },
  shapeLight: {
    position: 'absolute',
    width: SHAPE_SIZE_LARGE,
    height: SHAPE_SIZE_LARGE,
    backgroundColor: '#C7D9E5', // light blue
    borderRadius: 20,
    transform: [{ rotate: '45deg' }],
    bottom: SHAPE_SIZE_LARGE * 0.12,
    right: SHAPE_SIZE_LARGE * 0.07,
    
  },
  shapeDark: {
    position: 'absolute',
    width: SHAPE_SIZE_SMALL,
    height: SHAPE_SIZE_SMALL,
    backgroundColor: '#2F4157', // light blue
    borderRadius: 20,
    transform: [{ rotate: '20deg' }],
    bottom: SHAPE_SIZE_LARGE * 0.07,
    right: SHAPE_SIZE_LARGE * 0.35,
    
  },
  image: {
    width: '100%',
    height: '100%',
    zIndex: 3, // ensure it sits above the shapes
    marginLeft: IMAGE_SHIFT,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxxl, // e.g. 32
    fontWeight: '700',
    color: COLORS.textDark,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.md, // e.g. 16
    lineHeight: 22,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.sm,
  },
});

export default IndexScreen;