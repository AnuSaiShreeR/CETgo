// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import { useAuth } from '../context/AuthContext';
// import { RootStackParamList } from '../types';

// // Import Screens
// import IndexScreen from '../screens/IndexScreen';
// import LandingScreen from '../screens/LandingScreen';
// import LoginScreen from '../screens/LoginScreen';
// import SignupScreen from '../screens/SignupScreen';
// import RoundOnePredictor from '../screens/RoundOnePredictor';
// import FindYourFit from '../screens/FindYourFit';
// import MistakesToAvoid from '../screens/MistakesToAvoid';
// import TestApiScreen from '../screens/TestApiScreen';
// import { COLORS } from '../utils/theme';

// const Stack = createStackNavigator<RootStackParamList>();

// const Navigation = () => {
//   const { isLoggedIn } = useAuth();

//   return (
//     <NavigationContainer>
//       <Stack.Navigator
//         initialRouteName="Index"
//         screenOptions={{
//           headerStyle: {
//             backgroundColor: COLORS.cardBackground,
//             elevation: 0,
//             shadowOpacity: 0,
//           },
//           headerTitleStyle: {
//             fontWeight: 'bold',
//             color: COLORS.textDark,
//           },
//           headerTintColor: COLORS.primary,
//           cardStyle: { backgroundColor: COLORS.background },
//         }}
//       >
//         <Stack.Screen 
//           name="Index" 
//           component={IndexScreen} 
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen 
//           name="Landing" 
//           component={LandingScreen} 
//           options={{ title: 'CETgo' }}
//         />
//         <Stack.Screen 
//           name="Login" 
//           component={LoginScreen} 
//           options={{ title: 'Login' }}
//         />
//         <Stack.Screen 
//           name="Signup" 
//           component={SignupScreen} 
//           options={{ title: 'Create Account' }}
//         />
//         <Stack.Screen 
//           name="RoundOnePredictor" 
//           component={RoundOnePredictor}
//           options={{ 
//             title: 'Round 1 Predictor',
//             headerBackTitle: 'Back'
//           }}
//         />
//         <Stack.Screen 
//           name="FindYourFit" 
//           component={FindYourFit}
//           options={{ 
//             title: 'Find Your Fit',
//             headerBackTitle: 'Back'
//           }}
//         />
//         <Stack.Screen 
//           name="MistakesToAvoid" 
//           component={MistakesToAvoid}
//           options={{ 
//             title: 'Mistakes to Avoid',
//             headerBackTitle: 'Back'
//           }}
//         />
//         <Stack.Screen 
//           name="TestApi" 
//           component={TestApiScreen}
//           options={{ 
//             title: 'API Test',
//             headerBackTitle: 'Back'
//           }}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// };

// export default Navigation;
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';

// import LandingScreen from '../screens/LandingScreen';
// import LoginScreen from '../screens/LoginScreen';
// import IndexScreen from '../screens/IndexScreen';
// import MistakesToAvoid from '../screens/MistakesToAvoid'; // new screen added

// const Stack = createStackNavigator();

// export default function Navigation() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Index">
//         <Stack.Screen 
//           name="Index" 
//           component={IndexScreen} 
//           options={{ headerShown: false }} 
//         />
//         <Stack.Screen 
//           name="Landing" 
//           component={LandingScreen} 
//           options={{ title: 'CETgo' }} 
//         />
//         <Stack.Screen 
//           name="Login" 
//           component={LoginScreen} 
//           options={{ title: 'Login' }} 
//         />
//         <Stack.Screen 
//           name="MistakesToAvoid" 
//           component={MistakesToAvoid}
//           options={{ title: 'Mistakes to Avoid' }}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }


import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';
import { RootStackParamList } from '../types';

// Import Screens
import IndexScreen from '../screens/IndexScreen';
import LandingScreen from '../screens/LandingScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import RoundOnePredictor from '../screens/RoundOnePredictor';
import FindYourFit from '../screens/FindYourFit';
import MistakesToAvoid from '../screens/MistakesToAvoid';
import TestApiScreen from '../screens/TestApiScreen';
import { COLORS } from '../utils/theme';

const Stack = createStackNavigator<RootStackParamList>();

const Navigation = () => {
  const { isLoggedIn } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Index" // Starts with Index screen
        screenOptions={{
          headerStyle: {
            backgroundColor: COLORS.cardBackground,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTitleStyle: {
            fontWeight: 'bold',
            color: COLORS.textDark,
          },
          headerTintColor: COLORS.primary,
          cardStyle: { backgroundColor: COLORS.background },
        }}
      >
        <Stack.Screen 
          name="Index" 
          component={IndexScreen} 
          options={{ headerShown: false }} // No header for Index
        />
        <Stack.Screen 
          name="Landing" 
          component={LandingScreen} 
          options={{ title: 'CETgo' }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Login' }}
        />
        <Stack.Screen 
          name="Signup" 
          component={SignupScreen} 
          options={{ title: 'Create Account' }}
        />
        <Stack.Screen 
          name="RoundOnePredictor" 
          component={RoundOnePredictor}
          options={{ 
            title: 'Round 1 Predictor',
            headerBackTitle: 'Back'
          }}
        />
        <Stack.Screen 
          name="FindYourFit" 
          component={FindYourFit}
          options={{ 
            title: 'Find Your Fit',
            headerBackTitle: 'Back'
          }}
        />
        <Stack.Screen 
          name="MistakesToAvoid" 
          component={MistakesToAvoid}
          options={{ 
            title: 'Mistakes to Avoid',
            headerBackTitle: 'Back'
          }}
        />
        <Stack.Screen 
          name="TestApi" 
          component={TestApiScreen}
          options={{ 
            title: 'API Test',
            headerBackTitle: 'Back'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;


