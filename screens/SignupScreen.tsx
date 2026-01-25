// import React, { useState } from 'react';
// import { StyleSheet, View, Text, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform, Image } from 'react-native';

// import { StackNavigationProp } from '@react-navigation/stack';
// import { RootStackParamList } from '../types';
// import Input from '../components/Input';
// import Button from '../components/Button';
// import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';
// import { useAuth } from '../context/AuthContext';
// import { createUser } from '../api';

// interface SignupProps {
//   navigation: StackNavigationProp<RootStackParamList, 'Signup'>;
// }

// const SignupScreen: React.FC<SignupProps> = ({ navigation }) => {
//   const { login, isLoading } = useAuth();
//   const [email, setEmail] = useState('');
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [errors, setErrors] = useState({ email: '', username: '', password: '', confirmPassword: '' });
//   const [isRegistering, setIsRegistering] = useState(false);

//   const validateInputs = () => {
//     let valid = true;
//     const newErrors = { email: '', username: '', password: '', confirmPassword: '' };
//     // validation logic...
//     setErrors(newErrors);
//     return valid;
//   };

//   const handleSignup = async () => {
//     if (!validateInputs()) return;
//     setIsRegistering(true);
//     try {
//       const user = await createUser(username, email, password);
//       if (user) {
//         const success = await login(email, password);
//         if (success) navigation.navigate('Landing');
//         else navigation.navigate('Login');
//       }
//     } catch {
//       // error alert
//     } finally {
//       setIsRegistering(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//     >
//       {/* Decorative Circles */}
//       <View style={styles.circleLarge} />
//       <View style={styles.circleMedium} />
//       <View style={styles.circleSmall} />

//       <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
//         <View style={styles.formContainer}>
//           <Input
//             placeholder="Name"
//             value={username}
//             onChangeText={setUsername}
//             containerStyle={styles.inputContainer}
//             inputStyle={styles.input}
//             error={errors.username}
//           />
//           <Input
//             placeholder="Email"
//             value={email}
//             onChangeText={setEmail}
//             keyboardType="email-address"
//             autoCapitalize="none"
//             containerStyle={styles.inputContainer}
//             inputStyle={styles.input}
//             error={errors.email}
//           />
//           <Input
//             placeholder="Password"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry
//             containerStyle={styles.inputContainer}
//             inputStyle={styles.input}
//             error={errors.password}
//           />
//           <Input
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChangeText={setConfirmPassword}
//             secureTextEntry
//             containerStyle={styles.inputContainer}
//             inputStyle={styles.input}
//             error={errors.confirmPassword}
//           />

//           <Button
//             title="SIGN UP"
//             onPress={handleSignup}
//             isLoading={isLoading || isRegistering}
//             variant="primary"
//             size="small"
//             style={styles.signUpButton}
//             textStyle={styles.signUpButtonText}
//           />
//         </View>

//         <View style={styles.footerContainer}>
//           <Text style={styles.footerText}>Already have an account?</Text>
//           <TouchableOpacity onPress={() => navigation.navigate('Login')}>
//             <Text style={styles.footerLink}> SIGN IN</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>

//       <Image
//         source={require('../assets/signup.png')}
//         style={styles.bottomIllustration}
//       />
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//     position: 'relative',
//   },
//   circleLarge: {
//   position: 'absolute',
//   top: -100,
//   right: -100,
//   width: 220,
//   height: 220,
//   borderRadius: 200,
//   backgroundColor: COLORS.darkblue,
//   zIndex: 0,
// },

// circleSmall: {
//   position: 'absolute',
//   top: -50,
//   right: 45,
//   width: 115,
//   height: 115,
//   borderRadius: 100,
//   backgroundColor: COLORS.lightblue,
//   zIndex: 0,
// },

// circleMedium: {
//   position: 'absolute',
//   top: 590,
//   right: 250,
//   width: 255,
//   height: 255,
//   borderRadius: 500,
//   backgroundColor: '#577c8e',
//   zIndex: 0,
// },


//   scrollContainer: {
//   paddingTop: 20,
//   paddingHorizontal: SPACING.lg,
//   paddingBottom: SPACING.xl,
//   zIndex: 2, // ensure it's above background circles
// },
//   formContainer: {
//     padding: SPACING.lg,
//     paddingTop: 100,
//     marginTop: SPACING.md, // ← added to move the white box down
//   },
//   inputContainer: {
//     marginBottom: SPACING.md,
//     borderWidth: 0,
//   },
//   input: {
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.border,
//     paddingVertical: SPACING.sm,
//   },
//   signUpButton: {
//     width: '100%',
//     marginTop: SPACING.xl,
//     paddingHorizontal: SPACING.xl,
//     paddingVertical: 15, // ← added to increase height
//   },
//   signUpButtonText: {
//     fontSize: TYPOGRAPHY.fontSize.lg, // ← increased font size
//   },
//   footerContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 1,
//   },
//   footerText: {
//     color: COLORS.textLight,
//   },
//   footerLink: {
//     color: COLORS.primary,
//     fontWeight: 'bold',
//   },
//   bottomIllustration: {
//     position: 'absolute',
//     bottom: -10,
//     left: 15,
//     width: 160,
//     height: 160,
//     resizeMode: 'contain',
//   },
// });

// export default SignupScreen;

import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';

import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Input from '../components/Input';
import Button from '../components/Button';
import { COLORS, SPACING, TYPOGRAPHY } from '../utils/theme';
import { useAuth } from '../context/AuthContext';
import { createUser } from '../api';
import { Feather } from '@expo/vector-icons';

interface SignupProps {
  navigation: StackNavigationProp<RootStackParamList, 'Signup'>;
}

const SignupScreen: React.FC<SignupProps> = ({ navigation }) => {
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', username: '', password: '', confirmPassword: '' });
  const [isRegistering, setIsRegistering] = useState(false);

  // toggle states for password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validateInputs = () => {
    let valid = true;
    const newErrors = { email: '', username: '', password: '', confirmPassword: '' };
    // existing validation logic
    setErrors(newErrors);
    return valid;
  };

  const handleSignup = async () => {
    if (!validateInputs()) return;
    setIsRegistering(true);
    try {
      const user = await createUser(username, email, password);
      if (user) {
        const success = await login(email, password);
        if (success) navigation.navigate('Landing');
        else navigation.navigate('Login');
      }
    } catch {
      // error alert
    } finally {
      setIsRegistering(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        {/* Decorative Circles */}
        <View style={styles.circleLarge} />
        <View style={styles.circleMedium} />
        <View style={styles.circleSmall} />

        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.formContainer}>
              <Input
                placeholder="Name"
                value={username}
                onChangeText={setUsername}
                containerStyle={styles.inputContainer}
                inputStyle={styles.input}
                error={errors.username}
              />
              <Input
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                containerStyle={styles.inputContainer}
                inputStyle={styles.input}
                error={errors.email}
              />
              <View style={styles.passwordWrapper}>
                <Input
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  containerStyle={styles.inputContainer}
                  inputStyle={styles.input}
                  error={errors.password}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(prev => !prev)}
                >
                  <Feather name={showPassword ? 'eye-off' : 'eye'} size={20} color={COLORS.textLight} />
                </TouchableOpacity>
              </View>
              <View style={styles.passwordWrapper}>
                <Input
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirm}
                  containerStyle={styles.inputContainer}
                  inputStyle={styles.input}
                  error={errors.confirmPassword}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowConfirm(prev => !prev)}
                >
                  <Feather name={showConfirm ? 'eye-off' : 'eye'} size={20} color={COLORS.textLight} />
                </TouchableOpacity>
              </View>

              <Button
                title="SIGN UP"
                onPress={handleSignup}
                isLoading={isLoading || isRegistering}
                variant="primary"
                size="small"
                style={styles.signUpButton}
                textStyle={styles.signUpButtonText}
              />
            </View>

            <View style={styles.footerContainer}>
              <Text style={styles.footerText}>Already have an account?</Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.footerLink}> SIGN IN</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        {/* Fixed bottom illustration outside KeyboardAvoidingView */}
        <Image
          source={require('../assets/signup.png')}
          style={styles.bottomIllustration}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    position: 'relative',
  },
  keyboardContainer: {
    flex: 1,
    zIndex: 2, // ensure form is above circles
  },
  circleLarge: {
    position: 'absolute', top: -100, right: -100,
    width: 220, height: 220, borderRadius: 200,
    backgroundColor: COLORS.darkblue,
  },
  circleSmall: {
    position: 'absolute', top: -50, right: 45,
    width: 115, height: 115, borderRadius: 100,
    backgroundColor: COLORS.lightblue,
  },
  circleMedium: {
    position: 'absolute', top: 590, right: 250,
    width: 255, height: 255, borderRadius: 500,
    backgroundColor: '#577c8e',
  },
  scrollContainer: {
    paddingTop: 20,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  formContainer: {
    padding: SPACING.lg,
    paddingTop: 100,
    marginTop: SPACING.md,
  },
  inputContainer: {
    marginBottom: SPACING.md,
    borderWidth: 0,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: SPACING.sm,
  },
  passwordWrapper: {
    position: 'relative',
    marginBottom: SPACING.md,
  },
  eyeIcon: {
    position: 'absolute',
    right: 0,
    bottom: SPACING.sm + 4,
  },
  signUpButton: {
    width: '100%',
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingVertical: 15,
  },
  signUpButtonText: {
    fontSize: TYPOGRAPHY.fontSize.lg,
  },
  footerContainer: {
    flexDirection: 'row', justifyContent: 'center', marginTop: 1,
  },
  footerText: { color: COLORS.textLight },
  footerLink: { color: COLORS.primary, fontWeight: 'bold' },
  bottomIllustration: {
    position: 'absolute', bottom: -10, left: 15,
    width: 160, height: 160, resizeMode: 'contain',
    zIndex: 1, // behind form
  },
});

export default SignupScreen;