import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Switch,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [autoDetect, setAutoDetect] = useState(true);

  const handleLogout = () => {
    Alert.alert('Logout', 'Do you want to log out and return to Login?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () =>
          navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          }),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.greetingContainer}>
          <Text
            style={styles.greeting}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
          >
            Good Morning, User
          </Text>
          <Text style={styles.greetingSub}>Stay safe on your ride</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => Alert.alert('Settings', 'Ride safety settings will be available here.')}
            accessibilityLabel="Settings"
          >
            <Ionicons name="settings-outline" size={22} color="#0F172A" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.logoutButton}
            activeOpacity={0.8}
            onPress={handleLogout}
            accessibilityLabel="Logout"
          >
            <Ionicons name="log-out-outline" size={16} color="#DC2626" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Safety Status</Text>
            <View style={[styles.badge, isMonitoring ? styles.badgeActive : styles.badgeInactive]}>
              <Text style={[styles.badgeText, isMonitoring ? styles.badgeTextActive : styles.badgeTextInactive]}>
                {isMonitoring ? 'Active' : 'Inactive'}
              </Text>
            </View>
          </View>

          <View style={styles.statusCenter}>
            <View style={[styles.shieldCircle, isMonitoring && styles.shieldCircleActive]}>
              <Ionicons
                name="shield-outline"
                size={46}
                color={isMonitoring ? '#16A34A' : '#737373'}
              />
            </View>
            {isMonitoring && (
              <ActivityIndicator size="small" color="#16A34A" style={styles.loader} />
            )}
          </View>

          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Auto-Detect Crashes</Text>
            <Switch
              value={autoDetect}
              onValueChange={setAutoDetect}
              trackColor={{ false: '#CBD5E1', true: '#86EFAC' }}
              thumbColor={autoDetect ? '#16A34A' : '#F8FAFC'}
            />
          </View>

          <TouchableOpacity
            style={[styles.monitorButton, isMonitoring && styles.monitorButtonActive]}
            activeOpacity={0.85}
            onPress={() => setIsMonitoring((prev) => !prev)}
          >
            <Ionicons
              name={isMonitoring ? 'stop-circle-outline' : 'play-outline'}
              size={22}
              color="#FFFFFF"
              style={styles.monitorIcon}
            />
            <Text style={styles.monitorButtonText}>
              {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Last Ride Summary</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryCol}>
              <View style={[styles.summaryCircle, { backgroundColor: '#DBEAFE' }]}>
                <Ionicons name="time-outline" size={26} color="#2563EB" />
              </View>
              <Text style={styles.summaryLabel}>Duration</Text>
              <Text style={styles.summaryValue}>1h 23m</Text>
            </View>

            <View style={styles.summaryCol}>
              <View style={[styles.summaryCircle, { backgroundColor: '#DCFCE7' }]}>
                <Ionicons name="location-outline" size={26} color="#16A34A" />
              </View>
              <Text style={styles.summaryLabel}>Distance</Text>
              <Text style={styles.summaryValue}>15.2km</Text>
            </View>

            <View style={styles.summaryCol}>
              <View style={[styles.summaryCircle, { backgroundColor: '#F3E8FF' }]}>
                <Ionicons name="pulse-outline" size={26} color="#9333EA" />
              </View>
              <Text style={styles.summaryLabel}>Status</Text>
              <Text style={[styles.summaryValue, { color: '#16A34A' }]}>Safe</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Action</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity
              style={styles.actionButton}
              activeOpacity={0.8}
              onPress={() => Alert.alert('Contacts', 'Emergency contacts list opened.')}
            >
              <Ionicons name="person-outline" size={22} color="#0F172A" />
              <Text style={styles.actionText}>Contacts</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              activeOpacity={0.8}
              onPress={() => Alert.alert('History', 'Ride safety history opened.')}
            >
              <Ionicons name="time-outline" size={22} color="#0F172A" />
              <Text style={styles.actionText}>History</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={styles.emergencyBanner}
          activeOpacity={0.85}
          onPress={() =>
            Alert.alert(
              'Emergency Alert',
              'Press and hold the power button 3 times if you need immediate help.'
            )
          }
        >
          <Text style={styles.emergencyText}>
            <Text style={styles.emergencyBold}>Emergency:</Text> If you need immediate help, press
            and hold the power button 3 times.
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F5F6F7',
    borderBottomWidth: 1,
    borderBottomColor: '#ECEEF0',
  },
  greetingContainer: {
    flex: 1,
    marginRight: 8,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  greetingSub: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    padding: 6,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  logoutText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#DC2626',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 18,
  },
  card: {
    backgroundColor: '#F4F5F6',
    borderRadius: 18,
    padding: 20,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  badge: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeInactive: {
    backgroundColor: '#DCDCDD',
  },
  badgeActive: {
    backgroundColor: '#DCFCE7',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  badgeTextInactive: {
    color: '#334155',
  },
  badgeTextActive: {
    color: '#15803D',
  },
  statusCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  shieldCircle: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#E8E3E3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldCircleActive: {
    backgroundColor: '#DCFCE7',
  },
  loader: {
    marginLeft: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#334155',
  },
  monitorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#22C55E',
    height: 48,
    borderRadius: 12,
  },
  monitorButtonActive: {
    backgroundColor: '#EF4444',
  },
  monitorIcon: {
    marginRight: 8,
  },
  monitorButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  summaryCol: {
    flex: 1,
    alignItems: 'center',
  },
  summaryCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#E9EAEB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D4D4D8',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  emergencyBanner: {
    backgroundColor: '#F3EECF',
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  emergencyText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#9A4A0A',
  },
  emergencyBold: {
    fontWeight: '700',
  },
});