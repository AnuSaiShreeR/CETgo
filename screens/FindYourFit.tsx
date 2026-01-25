
// // Updated styling to match your UI design (as in image)
// // Assumes all logic and functionality stays unchanged

// import React, { useState } from 'react';
// import {
//   StyleSheet,
//   View,
//   Text,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   TouchableOpacity,
//   Image
// } from 'react-native';
// import { StackNavigationProp } from '@react-navigation/stack';
// import { RootStackParamList } from '../types';
// import Input from '../components/Input';
// import Dropdown from '../components/Dropdown';
// import Button from '../components/Button';
// import Card2 from '../components/Card2';
// import MenuModal from '../components/MenuModal';
// import { Feather } from '@expo/vector-icons';
// import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';
// import { useAuth } from '../context/AuthContext';

// // Assets
// import waveImageSrc from '../assets/wave2.png';
// import illustrationSrc from '../assets/illustration.png';
// import AmeobaSrc from '../assets/ameoba.png';


// // Data imports
// import collegesData from '../data/colleges.json';
// import branchesData from '../data/branches.json';
// import categoriesData from '../data/categories.json';
// import quotasData from '../data/quotas.json';
// import cutoffData from '../data/cutoffData.json';

// // Type
// type FindYourFitProps = {
//   navigation: StackNavigationProp<RootStackParamList, 'FindYourFit'>;
// };

// const FindYourFit: React.FC<FindYourFitProps> = ({ navigation }) => {
//   const { logout } = useAuth();
//   const [menuVisible, setMenuVisible] = useState(false);
//   const [profileVisible, setProfileVisible] = useState(false);
//   const [kCETRank, setKCETRank] = useState('');
//   const [categoryId, setCategoryId] = useState<string | null>(null);
//   const [quotaId, setQuotaId] = useState<string | null>(null);
//   const [branchId, setBranchId] = useState<string | null>(null);
//   const [results, setResults] = useState<any[]>([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [errors, setErrors] = useState({ rank: '', category: '', quota: '', branch: '' });

//   const selectedBranchName = branchesData.find(b => b.id === branchId)?.name || '';

//   const validateInputs = () => {
//     let valid = true;
//     const newErrors = { rank: '', category: '', quota: '', branch: '' };
//     if (!kCETRank) {
//       newErrors.rank = 'KCET Rank is required'; valid = false;
//     } else if (isNaN(Number(kCETRank)) || Number(kCETRank) <= 0) {
//       newErrors.rank = 'Please enter a valid rank'; valid = false;
//     }
//     if (!categoryId) { newErrors.category = 'Category is required'; valid = false; }
//     if (!quotaId)    { newErrors.quota = 'Quota is required'; valid = false; }
//     if (!branchId)   { newErrors.branch = 'Preferred branch is required'; valid = false; }
//     setErrors(newErrors);
//     return valid;
//   };

//  const findColleges = () => {
//   if (!validateInputs()) return;

//   setIsLoading(true);
//   setResults([]);

//   setTimeout(() => {
//     const rank = Number(kCETRank);

//     // Directly filter and map eligible colleges
//     const eligibleColleges = collegesData
//       .map(college => {
//         const cutoff = cutoffData.find(c =>
//           c.collegeId === college.id &&
//           c.branchId === branchId &&
//           c.categoryId === categoryId &&
//           c.quotaId === quotaId
//         );

//         if (cutoff && rank <= cutoff.cutoffRank) {
//           return {
//             college,
//             cutoffRank: cutoff.cutoffRank,
//             eligible: true,
//           };
//         }

//         return null;
//       })
//       .filter(Boolean) // remove nulls
//       .sort((a, b) => a.cutoffRank - b.cutoffRank) // sort by cutoffRank
//       .slice(0, 10); // top 10 eligible

//     setResults(eligibleColleges);
//     setIsLoading(false);
//   }, 1000);
// };


//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
//     >
//       <Image source={waveImageSrc} style={styles.waveImage} resizeMode="cover" />
//       <View style={styles.headerBar}>
//         <TouchableOpacity onPress={() => setMenuVisible(true)}>
//           <Feather name="menu" size={30} color={COLORS.darkblue} />
//         </TouchableOpacity>
//         <View style={styles.headerIcons}>
//           <TouchableOpacity onPress={() => navigation.navigate('Landing')}>
//             <Feather name="home" size={30} color={COLORS.darkblue} />
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => setProfileVisible(true)}>
//             <Feather name="user" size={30} color={COLORS.darkblue} />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <MenuModal
//         visible={menuVisible}
//         onClose={() => setMenuVisible(false)}
//         actions={[
//           { label: 'Round 1 Predictor', onPress: () => { setMenuVisible(false); navigation.navigate('RoundOnePredictor'); } },
//           { label: 'Mistakes to Avoid', onPress: () => { setMenuVisible(false); navigation.navigate('MistakesToAvoid'); } },
//           { label: 'Contact Us', onPress: () => { setMenuVisible(false); navigation.navigate('Landing'); } }
//         ]}
//         position="left"
//       />
//        <MenuModal
//   visible={profileVisible}
//   onClose={() => setProfileVisible(false)}
//   actions={[
//     {
//       label: 'Sign Out',
//       onPress: () => {
//         logout();                 // 1. Clear auth state
//         navigation.replace('Login'); // 2. Navigate to login screen
//       },
//     },
//   ]}
//   position="right"
// />

//       <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        

        
//           <Input
//             label="KCET Rank"
//             placeholder="Enter your rank"
//             keyboardType="number-pad"
//             value={kCETRank}
//             onChangeText={setKCETRank}
//             leftIcon={<Feather name="award" size={18} color={COLORS.textLight} />}
//             error={errors.rank}
//           />
//           <Dropdown
//             label="Category"
//             placeholder="Select Category"
//             options={categoriesData.map(c => ({ label: c.name, value: c.id }))}
//             leftIcon={<Feather name="layers" size={18} color={COLORS.textLight} />}
//             value={categoryId}
//             onValueChange={setCategoryId}
//             error={errors.category}
//           />
//           <Dropdown
//             label="Quota"
//             placeholder="Select Quota"
//             options={quotasData.map(q => ({ label: q.name, value: q.id }))}
//             leftIcon={<Feather name="tag" size={18} color={COLORS.textLight} />}
//             value={quotaId}
//             onValueChange={setQuotaId}
//             error={errors.quota}
//           />
//           <Dropdown
//             label="Preferred Branch"
//             placeholder="Select Branch"
//             options={branchesData.map(b => ({ label: b.name, value: b.id }))}
//             leftIcon={<Feather name="sliders" size={18} color={COLORS.textLight} />}
//             value={branchId}
//             onValueChange={setBranchId}
//             error={errors.branch}
//           />
//           <Button title="Submit" onPress={findColleges} isLoading={isLoading} style={styles.submitButton} />
      

//      <View style={styles.imageStack}>
//   <Image source={AmeobaSrc} style={styles.ameoba} resizeMode="contain" />
//   <Image source={illustrationSrc} style={styles.illustration} resizeMode="contain" />
// </View>

       

// {results.length > 0 && (
//   <View style={styles.resultsSection}>
//     <Text style={styles.resultsHeader}>Top 5 Colleges for {selectedBranchName}</Text>
//     {results.map((item, index) => (
//       <Card2 key={index} variant="outline" style={styles.resultCard}>
//         <View style={styles.resultCardContent}>
//           <Text style={styles.collegeName}>{index + 1}. {item.college.name}</Text>
//           <Text style={styles.cutoffText}>Cutoff: {item.cutoffRank}</Text>
//           <Text style={[styles.badge, styles.eligible]}>
//             Eligible
//           </Text>
//         </View>
//       </Card2>
//     ))}
//   </View>
// )}

//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: COLORS.white },
//   headerBar: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     paddingHorizontal: SPACING.lg,
//     paddingTop: SPACING.lg,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     zIndex: 3,
//     paddingBottom:15
//   },
//   headerIcons: { flexDirection: 'row', gap: SPACING.md },
//   waveImage: {
//     position: 'absolute',
//     top: 0,
//     width: '100%',
//     height: 120,
//     zIndex: 2
//   },
//   scrollContainer: { paddingHorizontal: SPACING.lg, paddingTop: 140, paddingBottom: SPACING.xxl, zIndex: 1 },
//   headerSection: { alignItems: 'center', marginBottom: SPACING.lg, marginTop: SPACING.xxxl ,paddingBottom:15},
//   headerText: { fontSize: TYPOGRAPHY.fontSize.xxl, fontWeight: 'bold', color: COLORS.textDark },
//   formCard: { padding: SPACING.lg, marginBottom: SPACING.lg, borderRadius: BORDER_RADIUS.xl },
//   submitButton: { marginTop: SPACING.md },
//   imageStack: {
//   position: 'relative',
//   width: '100%',
//   height: 200, // or adjust based on your needs
//   marginBottom: SPACING.xl,
// },

// ameoba: {
//   position: 'absolute',
//   width: '100%',
//   height: 200,
//   bottom: 0,
//   zIndex: 1,
// },

// illustration: {
//   position: 'absolute',
//   width: '100%',
//   height: 150,
//   top: 0,
//   zIndex: 2,
// },

//   resultsSection: { gap: SPACING.lg },
//   branchCard: { backgroundColor: COLORS.cardBackground, borderRadius: BORDER_RADIUS.xl, padding: SPACING.md },
//   branchTitle: { fontSize: TYPOGRAPHY.fontSize.lg, fontWeight: 'bold', color: COLORS.textDark, marginBottom: SPACING.sm, textAlign: 'center' },
//   collegeListItem: { fontSize: TYPOGRAPHY.fontSize.md, color: COLORS.textDark, marginVertical: SPACING.xs }
// });

// export default FindYourFit;

// screens/FindYourFit.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import Input from '../components/Input';
import Dropdown from '../components/Dropdown';
import Button from '../components/Button';
import Card2 from '../components/Card2';
import MenuModal from '../components/MenuModal';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';

// Assets
import waveImageSrc from '../assets/wave2.png';
import illustrationSrc from '../assets/illustration.png';
import amoebaImageSrc from '../assets/ameoba.png'; // 🔁 NEW IMPORT

// Data imports
import collegesData from '../data/colleges.json';
import branchesData from '../data/branches.json';
import categoriesData from '../data/categories.json';
import quotasData from '../data/quotas.json';
import cutoffData from '../data/cutoffData.json';

type FindYourFitProps = {
  navigation: StackNavigationProp<RootStackParamList, 'FindYourFit'>;
};

const FindYourFit: React.FC<FindYourFitProps> = ({ navigation }) => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);
  const [kCETRank, setKCETRank] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [quotaId, setQuotaId] = useState<string | null>(null);
  const [branchId, setBranchId] = useState<string | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({ rank: '', category: '', quota: '', branch: '' });

  const selectedBranchName = branchesData.find(b => b.id === branchId)?.name || '';

  const validateInputs = () => {
    let valid = true;
    const newErrors = { rank: '', category: '', quota: '', branch: '' };
    if (!kCETRank) {
      newErrors.rank = 'KCET Rank is required'; valid = false;
    } else if (isNaN(Number(kCETRank)) || Number(kCETRank) <= 0) {
      newErrors.rank = 'Please enter a valid rank'; valid = false;
    }
    if (!categoryId) { newErrors.category = 'Category is required'; valid = false; }
    if (!quotaId)    { newErrors.quota = 'Quota is required'; valid = false; }
    if (!branchId)   { newErrors.branch = 'Preferred branch is required'; valid = false; }
    setErrors(newErrors);
    return valid;
  };

  const findColleges = () => {
    if (!validateInputs()) return;
    setIsLoading(true);
    setResults([]);
    setTimeout(() => {
      const rank = Number(kCETRank);
      const possible: any[] = [];
      collegesData.forEach(college => {
        const cutoff = cutoffData.find(c =>
          c.collegeId === college.id &&
          c.branchId === branchId &&
          c.categoryId === categoryId &&
          c.quotaId === quotaId
        );
        if (cutoff) {
          possible.push({ college, cutoffRank: cutoff.cutoffRank, eligible: rank <= cutoff.cutoffRank });
        }
      });
      possible.sort((a, b) => a.cutoffRank - b.cutoffRank);
      setResults(possible.slice(0, 5));
      setIsLoading(false);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      <Image source={waveImageSrc} style={styles.waveImage} resizeMode="cover" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Feather name="menu" size={30} color={COLORS.darkblue} />
        </TouchableOpacity>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => navigation.navigate('Landing')}>
            <Feather name="home" size={30} color={COLORS.darkblue} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProfileVisible(true)}>
            <Feather name="user" size={30} color={COLORS.darkblue} />
          </TouchableOpacity>
        </View>
      </View>

      <MenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        actions={[
          { label: 'Round 1 Predictor', onPress: () => { setMenuVisible(false); navigation.navigate('RoundOnePredictor'); } },
          { label: 'Mistakes to Avoid', onPress: () => { setMenuVisible(false); navigation.navigate('MistakesToAvoid'); } },
          { label: 'Contact Us', onPress: () => { setMenuVisible(false); navigation.navigate('Landing'); } }
        ]}
        position="left"
      />
      <MenuModal
        visible={profileVisible}
        onClose={() => setProfileVisible(false)}
        actions={[{ label: 'Sign Out', onPress: () => {} } ]}
        position="right"
      />

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.formCard}>
          <Input
            label="KCET Rank"
            placeholder="Enter your rank"
            keyboardType="number-pad"
            value={kCETRank}
            onChangeText={setKCETRank}
            leftIcon={<Feather name="award" size={18} color={COLORS.textLight} />}
            error={errors.rank}
          />
          <Dropdown
            label="Category"
            placeholder="Select Category"
            options={categoriesData.map(c => ({ label: c.name, value: c.id }))}
            leftIcon={<Feather name="layers" size={18} color={COLORS.textLight} />}
            value={categoryId}
            onValueChange={setCategoryId}
            error={errors.category}
          />
          <Dropdown
            label="Quota"
            placeholder="Select Quota"
            options={quotasData.map(q => ({ label: q.name, value: q.id }))}
            leftIcon={<Feather name="tag" size={18} color={COLORS.textLight} />}
            value={quotaId}
            onValueChange={setQuotaId}
            error={errors.quota}
          />
          <Dropdown
            label="Preferred Branch"
            placeholder="Select Branch"
            options={branchesData.map(b => ({ label: b.name, value: b.id }))}
            leftIcon={<Feather name="sliders" size={18} color={COLORS.textLight} />}
            value={branchId}
            onValueChange={setBranchId}
            error={errors.branch}
          />
          <Button title="Submit" onPress={findColleges} isLoading={isLoading} style={styles.submitButton} />
        </View>

        {/* 🔁 Modified illustration with background image */}
        <View style={styles.illustrationWrapper}>
          <Image source={amoebaImageSrc} style={styles.amoeba} resizeMode="contain" />
          <Image source={illustrationSrc} style={styles.illustration} resizeMode="contain" />
        </View>

        {results.length > 0 && (
          <View style={styles.resultsSection}>
            <Text style={styles.resultsHeader}>Top 5 Colleges for {selectedBranchName}</Text>
            {results.map((item, index) => (
              <Card2 key={index} variant="outline" style={styles.resultCard}>
                <View>
                  <Text style={styles.collegeName}>{index + 1}. {item.college.name}</Text>
                  <Text style={styles.cutoffText}>Cutoff: {item.cutoffRank}</Text>
                  <Text style={[styles.badge, item.eligible ? styles.eligible : styles.notEligible]}>  
                    {item.eligible ? 'Eligible' : 'Not Eligible'}
                  </Text>
                </View>
              </Card2>

            ))}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  waveImage: {
    position: 'absolute', top: 0, width: '100%', height: 120, zIndex: 10
  },
  headerBar:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING.lg, paddingTop: SPACING.lg, paddingBottom: 30, zIndex: 10 },
  headerIcons:  { flexDirection: 'row', gap: SPACING.md },
  scrollContainer: { paddingHorizontal: SPACING.xl, paddingTop: 40, paddingBottom: SPACING.xxl, zIndex: 0 },
  submitButton: { marginTop: SPACING.lg },
  illustrationWrapper: {
    position: 'relative',
    width: '100%',
    height: 150,
    marginBottom: SPACING.sm,
  },
  amoeba: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  resultsSection: { marginTop: SPACING.lg },
  resultsHeader: { fontSize: TYPOGRAPHY.fontSize.lg, fontWeight: 'bold', color: COLORS.textDark, marginBottom: SPACING.sm },
  resultCard: { marginBottom: SPACING.md, borderWidth: 1, paddingBottom: 20 },
  resultCardContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  collegeName: { fontSize: TYPOGRAPHY.fontSize.md, color: COLORS.textDark },
  cutoffText: { fontSize: TYPOGRAPHY.fontSize.sm, color: COLORS.primary },
  badge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: BORDER_RADIUS.md },
  eligible: { backgroundColor: COLORS.white, color: '#228B22' },
  notEligible: { backgroundColor: COLORS.white, color: COLORS.error },
});

export default FindYourFit;

