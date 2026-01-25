
import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Input from '../components/Input';
import Button from '../components/Button';
import Card from '../components/Card';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';
import { useAuth } from '../context/AuthContext';

type LoginScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'Login'>;
};

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateInputs = () => {
    let valid = true;
    const newErrors = { email: '', password: '' };

    if (!email) {
      newErrors.email = 'Email is required';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
      valid = false;
    }

    if (!password) {
      newErrors.password = 'Password is required';
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleLogin = async () => {
    if (validateInputs()) {
      const success = await login(email, password);
      if (success) {
        navigation.replace('Landing');
      } else {
        Alert.alert('Login Failed', 'Invalid email or password. Please try again.');
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      {/* Background Circles */}
      <View style={styles.backgroundContainer}>
      <View style={styles.circleLeft} />
      <View style={styles.circleRight} />
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.welcomeText}>Welcome</Text>

          <Card variant="elevated" 
          style={{
            backgroundColor: 'transparent',
            shadowColor: 'transparent',
            elevation: 0,          
            }}>
            <Input
              
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              leftIcon="mail"
              error={errors.email}
            />
            <Input
              
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              isPassword
              leftIcon="lock"
              error={errors.password}
            />
            <TouchableOpacity style={styles.forgotPasswordContainer} activeOpacity={0.7}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>
            <Button
              title="SIGN IN"
              onPress={handleLogin}
              isLoading={isLoading}
              style={styles.signInButton}
            />
          </Card>

          <Text style={styles.infoText}>
            To unlock all the features and enjoy the full experience, just sign in when you're ready!
          </Text>

          <View style={styles.signupBar}>
            <Text style={styles.signupPrompt}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')} activeOpacity={0.7}>
              <Text style={styles.signupLink}>SIGN UP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    position: 'relative',
  },
  backgroundContainer: {
    position: 'absolute',
    width: '100%',
    height: 250,
    top: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleLeft: {
    position: 'absolute',
    width: 360,
    height: 360,
    borderRadius: 250,
    backgroundColor: COLORS.middleblue,
    marginLeft: -100,
    marginTop: -150,
    zIndex: 0,           // <-- draws above anything with lower zIndex
  
  },
  circleRight: {
    position: 'absolute',
    width: 310,
    height: 310,
    borderRadius: 200,
    backgroundColor: COLORS.lightblue,
    right: -100,
    top: -120,
    zIndex: 0,           // <-- sits behind circleLeft
  
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: 80,
    paddingBottom: SPACING.xl,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  welcomeText: {
    fontSize: TYPOGRAPHY.fontSize.xxxl,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 100,
  
  },
  formCard: {
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.xl,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  forgotPasswordText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.fontSize.sm,
  },
  signInButton: {
    marginTop: SPACING.sm,
    width: '100%',
    paddingVertical: 15,
  },
  infoText: {
    fontSize: 15,
    color: COLORS.textDark,
    textAlign: 'center',
    marginHorizontal: SPACING.md,
    paddingVertical: 60,
  },
 signupBar: {
  position: 'absolute',
  bottom: 0,         // how far below the bottom edge
  width: 500,          // fixed width
  left: '50%',         // start at horizontal center of screen
  transform: [
    { translateX: -250 }  // shift back by half the width
  ],
  backgroundColor: COLORS.middleblue,
  paddingVertical: SPACING.md,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
},

  signupPrompt: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.white,
  },
  signupLink: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: '#1e1e1e',
    fontWeight: 'bold',
    marginLeft: SPACING.xs,
  },
});

export default LoginScreen;