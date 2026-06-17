import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Pressable,
  FlatList,
  useWindowDimensions,
  StatusBar,
  TextInput,
  Alert
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useApp } from '../context/AppContext';
import { staticPrograms } from '../data/programs';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Profile'>;

interface ProfileScreenProps {
  navigation: ProfileScreenNavigationProp;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, logout, savedProgramIds, appliedPrograms, toggleSave, updateUser } = useApp();
  const [activeTab, setActiveTab] = useState<'applied' | 'saved'>('applied');
  
  // Profile editing states
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editEmail, setEditEmail] = useState(user?.email || '');

  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  // Resolve saved programs objects
  const savedPrograms = staticPrograms.filter(p => savedProgramIds.includes(p.id));

  // Initials
  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  const handleSaveChanges = () => {
    if (!editName.trim()) {
      Alert.alert('Error', 'Name cannot be empty.');
      return;
    }
    if (!editEmail.trim() || !/\S+@\S+\.\S+/.test(editEmail)) {
      Alert.alert('Error', 'Please enter a valid email.');
      return;
    }

    updateUser(editName, editEmail);
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully.');
  };

  const handleCancel = () => {
    setEditName(user?.name || '');
    setEditEmail(user?.email || '');
    setIsEditing(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={22} color="#0F172A" />
        </Pressable>
        <Text style={styles.headerTitle}>Student Profile</Text>
        <Pressable
          style={styles.backButton}
          onPress={() => {
            Alert.alert(
              "Logout",
              "Are you sure you want to log out?",
              [
                { text: "Cancel", style: "cancel" },
                { text: "Log Out", onPress: () => logout(), style: "destructive" }
              ]
            );
          }}
          accessibilityRole="button"
          accessibilityLabel="Logout"
        >
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
        </Pressable>
      </View>

      {/* Profile Info Card */}
      <View style={styles.profileContainer}>
        <LinearGradient
          colors={['#FFFFFF', '#F8FAFC']}
          style={styles.profileCard}
        >
          <View style={styles.profileCardHeader}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['#6366F1', '#4F46E5']}
                style={styles.avatarGradient}
              >
                <Text style={styles.avatarText}>{initials}</Text>
              </LinearGradient>
            </View>

            {!isEditing ? (
              <View style={styles.detailsContainer}>
                <Text style={styles.userName}>{user?.name}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
                <Pressable
                  style={styles.editProfileButton}
                  onPress={() => {
                    setEditName(user?.name || '');
                    setEditEmail(user?.email || '');
                    setIsEditing(true);
                  }}
                >
                  <Ionicons name="create-outline" size={14} color="#6366F1" />
                  <Text style={styles.editProfileText}>Edit Profile</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.editFormContainer}>
                <TextInput
                  style={styles.input}
                  placeholder="Full Name"
                  value={editName}
                  onChangeText={setEditName}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Email Address"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={editEmail}
                  onChangeText={setEditEmail}
                />
                <View style={styles.actionRow}>
                  <Pressable style={[styles.formBtn, styles.saveBtn]} onPress={handleSaveChanges}>
                    <Text style={styles.saveBtnText}>Save</Text>
                  </Pressable>
                  <Pressable style={[styles.formBtn, styles.cancelBtn]} onPress={handleCancel}>
                    <Text style={styles.cancelBtnText}>Cancel</Text>
                  </Pressable>
                </View>
              </View>
            )}
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{appliedPrograms.length}</Text>
              <Text style={styles.statLabel}>Applications</Text>
            </View>
            <View style={[styles.statBox, styles.statDivider]}>
              <Text style={styles.statNumber}>{savedPrograms.length}</Text>
              <Text style={styles.statLabel}>Bookmarks</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Tabs */}
      <View style={styles.tabBar}>
        <Pressable
          style={[styles.tabButton, activeTab === 'applied' && styles.tabButtonActive]}
          onPress={() => setActiveTab('applied')}
        >
          <Ionicons name="document-text" size={18} color={activeTab === 'applied' ? '#6366F1' : '#64748B'} />
          <Text style={[styles.tabText, activeTab === 'applied' && styles.tabTextActive]}>
            Applications
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tabButton, activeTab === 'saved' && styles.tabButtonActive]}
          onPress={() => setActiveTab('saved')}
        >
          <Ionicons name="bookmark" size={18} color={activeTab === 'saved' ? '#6366F1' : '#64748B'} />
          <Text style={[styles.tabText, activeTab === 'saved' && styles.tabTextActive]}>
            Saved Universities
          </Text>
        </Pressable>
      </View>

      {/* Tab Contents */}
      {activeTab === 'applied' ? (
        <FlatList
          data={appliedPrograms}
          keyExtractor={(item, index) => `${item.programId}-${index}`}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => {
            const program = staticPrograms.find((p) => p.id === item.programId);
            return (
              <View style={styles.appCard}>
                <View style={styles.appCardHeader}>
                  <View style={styles.appUniversityInfo}>
                    <Text style={styles.appUniversityName}>{item.universityName}</Text>
                    <Text style={styles.appCourseName}>{item.course}</Text>
                  </View>
                  <View style={styles.appliedBadge}>
                    <Ionicons name="checkmark-circle" size={12} color="#15803D" style={{ marginRight: 4 }} />
                    <Text style={styles.appliedBadgeText}>Applied</Text>
                  </View>
                </View>

                <View style={styles.appDetailsRow}>
                  <Text style={styles.appDetailText}>Applicant: {item.name}</Text>
                  <Text style={styles.appDetailText}>{item.date}</Text>
                </View>
              </View>
            );
          }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="document-text-outline" size={48} color="#CBD5E1" />
              <Text style={styles.emptyTextTitle}>No Applications Yet</Text>
              <Text style={styles.emptyTextSub}>Your submitted university inquiry forms will appear here.</Text>
            </View>
          }
        />
      ) : (
        <FlatList
          data={savedPrograms}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <View style={styles.savedCard}>
              <Pressable
                style={styles.savedCardPressable}
                onPress={() => navigation.navigate('Details', { program: item })}
              >
                <View style={[styles.savedBadge, { backgroundColor: item.bannerColor }]}>
                  <Text style={{ color: item.accentColor, fontWeight: '700', fontSize: 11 }}>
                    {item.ranking}
                  </Text>
                </View>
                <View style={styles.savedCardContent}>
                  <Text style={styles.savedUniversityName}>{item.university}</Text>
                  <Text style={styles.savedCountryName}>
                    {item.countryFlag} {item.country}
                  </Text>
                </View>
              </Pressable>
              
              <Pressable
                style={styles.unsaveButton}
                onPress={() => toggleSave(item.id)}
              >
                <Ionicons name="trash-outline" size={18} color="#EF4444" />
              </Pressable>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Ionicons name="bookmark-outline" size={48} color="#CBD5E1" />
              <Text style={styles.emptyTextTitle}>No Saved Universities</Text>
              <Text style={styles.emptyTextSub}>Tap the bookmark icon on cards to save universities of interest.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    height: 56,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  profileContainer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  profileCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  profileCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: 'hidden',
    marginRight: 16,
    borderWidth: 3,
    borderColor: '#EEF2FF',
  },
  avatarGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  detailsContainer: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  userEmail: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 8,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 4,
  },
  editProfileText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6366F1',
  },
  editFormContainer: {
    flex: 1,
    gap: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 36,
    fontSize: 14,
    color: '#0F172A',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  formBtn: {
    flex: 1,
    height: 32,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtn: {
    backgroundColor: '#6366F1',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  cancelBtn: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cancelBtnText: {
    color: '#475569',
    fontSize: 13,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 16,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    borderLeftWidth: 1,
    borderLeftColor: '#E2E8F0',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 4,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  tabButtonActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#6366F1',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#6366F1',
  },
  listContent: {
    padding: 16,
  },
  appCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  appCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    paddingBottom: 10,
    marginBottom: 10,
  },
  appUniversityInfo: {
    flex: 1,
  },
  appUniversityName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  appCourseName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6366F1',
    marginTop: 2,
  },
  appliedBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  appliedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  appDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  appDetailText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  savedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  savedCardPressable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  savedBadge: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    marginRight: 12,
  },
  savedCardContent: {
    flex: 1,
  },
  savedUniversityName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  savedCountryName: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  unsaveButton: {
    padding: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTextTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#475569',
    marginTop: 12,
  },
  emptyTextSub: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: 32,
  },
});
export default ProfileScreen;
