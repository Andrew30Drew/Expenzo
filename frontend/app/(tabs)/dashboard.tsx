import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  Dimensions,
  ActivityIndicator
} from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Wallet, TrendingUp, TrendingDown, Plus, Users } from 'lucide-react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import Colors from '@/constants/Colors';
import { GlassView } from '@/components/GlassView';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const router = useRouter();
  const colorScheme = (useColorScheme() ?? 'dark') as 'light' | 'dark';
  const theme = Colors[colorScheme];
  
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    // In a real app, you'd fetch this from the backend
    const loadData = async () => {
      // Simulate loading
      setTimeout(() => setLoading(false), 800);
    };
    loadData();
  }, []);

  const handleLogout = async () => {
    await AsyncStorage.clear();
    router.replace('/(auth)/login');
  };

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background, justifyContent: 'center' }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.textSecondary }]}>Total Balance</Text>
            <Text style={[styles.balance, { color: theme.text }]}>Rs. 248,500.00</Text>
          </View>
          <TouchableOpacity onPress={handleLogout}>
            <GlassView style={styles.profileIcon} borderRadius={24}>
              <Text style={{ color: theme.accent, fontWeight: 'bold' }}>AP</Text>
            </GlassView>
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <GlassView style={styles.statCard}>
            <View style={[styles.iconCircle, { backgroundColor: theme.success + '20' }]}>
              <TrendingUp size={20} color={theme.success} />
            </View>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Income</Text>
            <Text style={[styles.statValue, { color: theme.text }]}>Rs. 85,000</Text>
          </GlassView>

          <GlassView style={styles.statCard}>
            <View style={[styles.iconCircle, { backgroundColor: theme.error + '20' }]}>
              <TrendingDown size={20} color={theme.error} />
            </View>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Expenses</Text>
            <Text style={[styles.statValue, { color: theme.text }]}>Rs. 32,400</Text>
          </GlassView>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionBtn}>
              <GlassView style={styles.actionIcon} borderRadius={16}>
                <Plus size={24} color={theme.accent} />
              </GlassView>
              <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Add Expense</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <GlassView style={styles.actionIcon} borderRadius={16}>
                <Wallet size={24} color={theme.accent} />
              </GlassView>
              <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Add Income</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionBtn}>
              <GlassView style={styles.actionIcon} borderRadius={16}>
                <Users size={24} color={theme.accent} />
              </GlassView>
              <Text style={[styles.actionLabel, { color: theme.textSecondary }]}>Partner</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Transactions</Text>
          {[1, 2, 3].map((i) => (
            <GlassView key={i} style={styles.transactionItem} borderRadius={16}>
              <View style={styles.transactionInfo}>
                <Text style={[styles.transactionTitle, { color: theme.text }]}>Grocery Shopping</Text>
                <Text style={[styles.transactionDate, { color: theme.textSecondary }]}>Today, 2:45 PM</Text>
              </View>
              <Text style={[styles.transactionAmount, { color: theme.error }]}>- Rs. 4,500</Text>
            </GlassView>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  greeting: {
    fontSize: 14,
    marginBottom: 4,
  },
  balance: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  profileIcon: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  statCard: {
    width: (width - 64) / 2,
    padding: 16,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  actionBtn: {
    alignItems: 'center',
    width: (width - 80) / 3,
  },
  actionIcon: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    textAlign: 'center',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
