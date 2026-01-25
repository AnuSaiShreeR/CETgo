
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
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Dropdown from '../components/Dropdown';
import Button from '../components/Button';
import Card from '../components/Card';
import MenuModal from '../components/MenuModal';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../utils/theme';

// Data
import collegesData from '../data/colleges.json';
import branchesData from '../data/branches.json';
import categoriesData from '../data/categories.json';
import quotasData from '../data/quotas.json';
import cutoffData from '../data/cutoffData.json';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'RoundOnePredictor'>;
};

const RoundOnePredictor: React.FC<Props> = ({ navigation }) => {
  const { logout } = useAuth();
  const [rank, setRank] = useState('');
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [quotaId, setQuotaId] = useState<string | null>(null);
  const [preferencesList, setPreferencesList] = useState(
    [0,1,2].map(() => ({ collegeId: null as string | null, branchId: null as string | null }))
  );
  const [result, setResult] = useState<string | null>(null);
  const [errors, setErrors] = useState({ rank: '', category: '', quota: '', preferences: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [menuVisible, setMenuVisible] = useState(false);
  const [profileVisible, setProfileVisible] = useState(false);

  const updatePreference = (index: number, field: 'collegeId' | 'branchId', value: string | null) => {
    const updated = [...preferencesList];
    updated[index] = { ...updated[index], [field]: value };
    setPreferencesList(updated);
  };

  const validate = () => {
    const errs = { rank: '', category: '', quota: '', preferences: '' };
    let ok = true;
    if (!rank) { errs.rank = 'Required'; ok = false; }
    else if (isNaN(Number(rank)) || Number(rank) <= 0) { errs.rank = 'Invalid'; ok = false; }
    if (!categoryId) { errs.category = 'Required'; ok = false; }
    if (!quotaId)    { errs.quota = 'Required'; ok = false; }
    const hasPref = preferencesList.some(p => p.collegeId && p.branchId);
    if (!hasPref) { errs.preferences = 'At least one preference required'; ok = false; }
    setErrors(errs);
    return ok;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitted(true);
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const numRank = Number(rank);
      const possible: { collegeName?: string; branchName?: string; cutoffRank: number }[] = [];

      preferencesList.forEach(pref => {
        if (pref.collegeId && pref.branchId) {
          const cutoff = cutoffData.find(c =>
            c.collegeId === pref.collegeId &&
            c.branchId === pref.branchId &&
            c.categoryId === categoryId &&
            c.quotaId === quotaId
          );
          if (cutoff && numRank <= cutoff.cutoffRank) {
            const coll = collegesData.find(c => c.id === pref.collegeId);
            const br = branchesData.find(b => b.id === pref.branchId);
            possible.push({ collegeName: coll?.name, branchName: br?.name, cutoffRank: cutoff.cutoffRank });
          }
        }
      });

      if (possible.length > 0) {
        possible.sort((a, b) => a.cutoffRank - b.cutoffRank);
        const best = possible[0];
        setResult(`Based on your rank of ${numRank}, you're likely to get admission in ${best.collegeName} for ${best.branchName} (Last year's cutoff: ${best.cutoffRank})`);
      } else {
        setResult(`Based on your rank of ${numRank}, none of your preferences match the cutoff criteria. Please consider other colleges or branches.`);
      }
      setLoading(false);
    }, 800);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={64}
    >
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Feather name="menu" size={30} color={COLORS.white} />
        </TouchableOpacity>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => navigation.navigate('Landing')}>
            <Feather name="home" size={30} color={COLORS.white} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setProfileVisible(true)}>
            <Feather name="user" size={30} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </View>

      <MenuModal
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        actions={[
          { label: 'Find Your Fit', onPress: () => navigation.navigate('FindYourFit') },
          { label: 'Mistakes to Avoid', onPress: () => navigation.navigate('MistakesToAvoid') },
          { label: 'Contact Us', onPress: () => { setMenuVisible(false); navigation.navigate('Landing'); } },
        ]}
        position="left"
      />

      <MenuModal
  visible={profileVisible}
  onClose={() => setProfileVisible(false)}
  actions={[
    {
      label: 'Sign Out',
      onPress: () => {
        logout();                 // 1. Clear auth state
        navigation.replace('Login'); // 2. Navigate to login screen
      },
    },
  ]}
  position="right"
/>

      <Image source={require('../assets/wave.png')} style={styles.waveImage} resizeMode="cover" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card variant="elevated" style={[styles.card, styles.cardFlat]}>
          <Input
            label="KCET Rank"
            placeholder="Enter your rank"
            keyboardType="number-pad"
            value={rank}
            onChangeText={setRank}
            leftIcon={<Feather name="help-circle" size={18} color={COLORS.textLight} />} 
            error={errors.rank}
          />
          <Dropdown
            label="Category"
            placeholder="Select Category"
            options={categoriesData.map(c => ({ label: c.name, value: c.id }))}
            value={categoryId}
            onValueChange={setCategoryId}
            error={errors.category}
          />
          <Dropdown
            label="Quota"
            placeholder="Select Quota"
            options={quotasData.map(q => ({ label: q.name, value: q.id }))}
            value={quotaId}
            onValueChange={setQuotaId}
            error={errors.quota}
          />

          {/* Preferences */}
          <View style={{ marginTop: SPACING.md }}> 
            <Text style={{ fontWeight: 'bold', marginBottom: SPACING.sm }}>College + Branch Preferences</Text>
            {errors.preferences ? <Text style={{ color: COLORS.error }}>{errors.preferences}</Text> : null}
            {preferencesList.map((pref, idx) => (
              <View key={idx} style={{ marginBottom: SPACING.md }}>
                <Text style={{ marginBottom: SPACING.xs }}>Preference {idx + 1}</Text>
                <Dropdown
                  placeholder="College"
                  options={collegesData.map(c => ({ label: c.name, value: c.id }))}
                  value={pref.collegeId}
                  onValueChange={val => updatePreference(idx, 'collegeId', val)}
                />
                <Dropdown
                  placeholder="Branch"
                  options={branchesData.map(b => ({ label: b.name, value: b.id }))}
                  value={pref.branchId}
                  onValueChange={val => updatePreference(idx, 'branchId', val)}
                />
              </View>
            ))}
          </View>

          <Button title="Submit" onPress={handleSubmit} isLoading={loading} style={styles.button} />

          {result && (
            <View style={styles.resultBox}>
              <Text style={styles.resultText}>{result}</Text>
            </View>
          )}
        </Card>
        {submitted && (
          <>
            <View style={styles.bottomShape} />
            <View style={styles.bottomImageContainer}>
              <Image source={require('../assets/round1.png')} style={styles.bottomImage} />
            </View>
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: COLORS.white },
  headerBar:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING.lg, paddingTop: SPACING.lg, paddingBottom: 50, zIndex: 10 },
  headerIcons:  { flexDirection: 'row', gap: SPACING.md },
  waveImage:    { position: 'absolute', top: -1, width: 390, height: 120 },  
  content:      { paddingHorizontal: SPACING.lg, paddingTop: SPACING.xl, paddingBottom: SPACING.xxl, zIndex: 1 },
  card:         { padding: SPACING.md, borderRadius: BORDER_RADIUS.xl, backgroundColor: COLORS.white, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, elevation: 5, marginBottom: 30, marginTop: -30 },
  cardFlat:     { backgroundColor: 'transparent', shadowOpacity: 0, elevation: 0, borderWidth: 0 },
  button:       { marginTop: SPACING.xl },
  resultBox:    { marginTop: SPACING.lg, backgroundColor: '#f4efeb', borderRadius: BORDER_RADIUS.md, borderLeftWidth: 4, borderLeftColor: COLORS.darkblue, padding: SPACING.md },
  resultText:   { fontSize: TYPOGRAPHY.fontSize.md, color: COLORS.textDark, lineHeight: 22 },
  bottomShape:  { position: 'absolute', bottom: -80, left: -30, width: 200, height: 200, backgroundColor: COLORS.lightblue, borderRadius: 20, zIndex: -1, transform: [{ rotate: '37deg' }] },
  bottomImageContainer: { position: 'absolute', bottom: -10, left: 25, zIndex: 2 },
  bottomImage:  { width: 145, height: 145, borderRadius: 40 },
});

export default RoundOnePredictor;



