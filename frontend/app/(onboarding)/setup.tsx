import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  TextInput,
  FlatList,
  Alert,
  ActivityIndicator,
  Dimensions
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { 
  Search, 
  Calendar, 
  TrendingUp, 
  UserPlus, 
  ChevronRight, 
  ChevronLeft,
  Check
} from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useColorScheme } from '@/hooks/useColorScheme';
import Colors from '@/constants/Colors';
import { CustomInput } from '@/components/CustomInput';
import { GlassView } from '@/components/GlassView';

const { width } = Dimensions.get('window');

const CURRENCIES = [
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs.' },
  { code: 'GBP', name: 'British Pound Sterling', symbol: '£' },
  { code: 'USD', name: 'United States Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
];

const API_URL = 'http://192.168.1.3:5000/api';

export default function OnboardingSetup() {
  const router = useRouter();
  const colorScheme = (useColorScheme() ?? 'dark') as 'light' | 'dark';
  const theme = Colors[colorScheme];

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [baseCurrency, setBaseCurrency] = useState('LKR');
  const [incomeType, setIncomeType] = useState('FIXED');
  const [monthlyIncome, setMonthlyIncome] = useState('');
  const [currencySearch, setCurrencySearch] = useState('');

  const filteredCurrencies = CURRENCIES.filter(c => 
    c.code.toLowerCase().includes(currencySearch.toLowerCase()) || 
    c.name.toLowerCase().includes(currencySearch.toLowerCase())
  );

  const nextStep = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep(step + 1);
  };

  const prevStep = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStep(step - 1);
  };

  const handleFinish = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      await axios.patch(`${API_URL}/user/onboarding`, {
        baseCurrency,
        incomeType,
        monthlyIncome: parseFloat(monthlyIncome),
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      await AsyncStorage.setItem('onboardingCompleted', 'true');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)/dashboard');
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to complete onboarding');
    } finally {
      setLoading(false);
    }
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>Choose Your Base Currency</Text>
      <Text style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
        All your reports will be generated in this currency.
      </Text>

      <View style={[styles.searchContainer, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Search size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search currency..."
          placeholderTextColor={theme.textSecondary}
          value={currencySearch}
          onChangeText={setCurrencySearch}
        />
      </View>

      <View style={styles.currencyList}>
        {filteredCurrencies.map((item) => (
          <TouchableOpacity 
            key={item.code}
            style={[
              styles.currencyItem, 
              { 
                backgroundColor: baseCurrency === item.code ? theme.accent + '20' : 'transparent',
                borderColor: baseCurrency === item.code ? theme.accent : theme.border 
              }
            ]}
            onPress={() => {
              setBaseCurrency(item.code);
              Haptics.selectionAsync();
            }}
          >
            <View style={styles.currencyInfo}>
              <Text style={[styles.currencyCode, { color: theme.text }]}>{item.code}</Text>
              <Text style={[styles.currencyName, { color: theme.textSecondary }]}>{item.name}</Text>
            </View>
            {baseCurrency === item.code && <Check size={20} color={theme.accent} />}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>How do you get paid?</Text>
      <Text style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
        We'll help you track both stable and variable income.
      </Text>

      <View style={styles.incomeCards}>
        <TouchableOpacity 
          style={[
            styles.incomeCard, 
            { 
              backgroundColor: theme.surface, 
              borderColor: incomeType === 'FIXED' ? theme.accent : theme.border,
              borderWidth: incomeType === 'FIXED' ? 2 : 1
            }
          ]}
          onPress={() => {
            setIncomeType('FIXED');
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          }}
        >
          <Calendar size={32} color={incomeType === 'FIXED' ? theme.accent : theme.textSecondary} />
          <Text style={[styles.incomeCardText, { color: theme.text }]}>Fixed Salary</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[
            styles.incomeCard, 
            { 
              backgroundColor: theme.surface, 
              borderColor: incomeType === 'PROJECT' ? theme.accent : theme.border,
              borderWidth: incomeType === 'PROJECT' ? 2 : 1
            }
          ]}
          onPress={() => {
            setIncomeType('PROJECT');
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          }}
        >
          <TrendingUp size={32} color={incomeType === 'PROJECT' ? theme.accent : theme.textSecondary} />
          <Text style={[styles.incomeCardText, { color: theme.text }]}>Project-Based</Text>
        </TouchableOpacity>
      </View>

      <CustomInput
        label={`Average Monthly Income (${baseCurrency})`}
        placeholder="e.g. 150000"
        value={monthlyIncome}
        onChangeText={setMonthlyIncome}
        keyboardType="numeric"
      />
    </View>
  );

  const renderStep3 = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>Team up or Solo?</Text>
      <Text style={[styles.stepSubtitle, { color: theme.textSecondary }]}>
        You can track finances together or keep it personal.
      </Text>

      <GlassView style={styles.partnerInfo}>
        <UserPlus size={40} color={theme.accent} style={{ marginBottom: 16 }} />
        <Text style={[styles.partnerDesc, { color: theme.text }]}>
          Partner linking allows shared expense tracking and combined wealth overview.
        </Text>
      </GlassView>

      <View style={styles.partnerButtons}>
        <TouchableOpacity 
          style={[styles.partnerBtn, { backgroundColor: theme.accent }]}
          onPress={handleFinish}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <Text style={[styles.partnerBtnText, { color: '#000' }]}>Start Solo - Invite Later</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={[styles.secondaryBtn, { borderColor: theme.border }]}>
          <Text style={[styles.secondaryBtnText, { color: theme.text }]}>Invite Partner Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.progressHeader}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { backgroundColor: theme.accent, width: `${(step / 3) * 100}%` }]} />
        </View>
        <Text style={[styles.stepIndicator, { color: theme.textSecondary }]}>Step {step} of 3</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </ScrollView>

      <View style={styles.navButtons}>
        {step > 1 && (
          <TouchableOpacity style={[styles.navBtn, { backgroundColor: theme.surface }]} onPress={prevStep}>
            <ChevronLeft size={24} color={theme.text} />
            <Text style={[styles.navBtnText, { color: theme.text }]}>Back</Text>
          </TouchableOpacity>
        )}
        <View style={{ flex: 1 }} />
        {step < 3 && (
          <TouchableOpacity 
            style={[styles.navBtn, { backgroundColor: theme.accent }]} 
            onPress={nextStep}
            disabled={step === 2 && !monthlyIncome}
          >
            <Text style={[styles.navBtnText, { color: '#000' }]}>Next</Text>
            <ChevronRight size={24} color="#000" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressHeader: {
    paddingTop: 60,
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#333',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  stepIndicator: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  stepContainer: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    marginBottom: 32,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  currencyList: {
    maxHeight: 400,
  },
  currencyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  currencyInfo: {
    flex: 1,
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  currencyName: {
    fontSize: 12,
  },
  incomeCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  incomeCard: {
    width: (width - 64) / 2,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  incomeCardText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: 'bold',
  },
  partnerInfo: {
    padding: 32,
    alignItems: 'center',
    marginBottom: 40,
  },
  partnerDesc: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
  },
  partnerButtons: {
    gap: 16,
  },
  partnerBtn: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  partnerBtnText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryBtn: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '500',
  },
  navButtons: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
    flexDirection: 'row',
  },
  navBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    gap: 8,
  },
  navBtnText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
