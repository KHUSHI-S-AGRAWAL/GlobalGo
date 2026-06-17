import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  Pressable,
  useWindowDimensions,
  StatusBar,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  ImageBackground
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';

type DetailsScreenRouteProp = RouteProp<RootStackParamList, 'Details'>;
type DetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Details'>;

interface DetailsScreenProps {
  route: DetailsScreenRouteProp;
  navigation: DetailsScreenNavigationProp;
}

export const DetailsScreen: React.FC<DetailsScreenProps> = ({ route, navigation }) => {
  const { program } = route.params;
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const { savedProgramIds, toggleSave, applyToProgram } = useApp();

  const isSaved = savedProgramIds.includes(program.id);

  // Form states
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(program.popularCourses[0]);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form errors
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleApplyPress = () => {
    setModalVisible(true);
  };

  const validateForm = () => {
    let valid = true;
    let newErrors: { name?: string; email?: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Full name is required';
      valid = false;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Valid email is required';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    setSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      // Save application details to Global AppContext
      applyToProgram({
        programId: program.id,
        universityName: program.university,
        course: selectedCourse,
        name: name,
        email: email
      });

      setSubmitting(false);
      setSuccess(true);
      
      // Auto close modal after showing success state
      setTimeout(() => {
        setModalVisible(false);
        // Reset states
        setName('');
        setEmail('');
        setPhone('');
        setSuccess(false);
      }, 2000);
    }, 1200);
  };

  // Extract university initials for emblem
  const initials = program.university
    .split(' ')
    .filter(word => !['of', 'the', 'and', 'at'].includes(word.toLowerCase()))
    .map(word => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" translucent={true} backgroundColor="transparent" />
      
      {/* Scrollable Main Area */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Dynamic Image Header Banner with overlays */}
        <ImageBackground
          source={{ uri: program.imageUrl }}
          style={styles.headerBanner}
          resizeMode="cover"
        >
          <LinearGradient
            colors={['rgba(15, 23, 42, 0.4)', 'rgba(15, 23, 42, 0.8)']}
            style={styles.bannerOverlayGradient}
          >
            {/* Nav Row */}
            <View style={styles.headerNavRow}>
              <Pressable
                style={styles.circleBtn}
                onPress={() => navigation.goBack()}
                accessibilityRole="button"
                accessibilityLabel="Go back to list"
              >
                <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
              </Pressable>

              <Pressable
                style={styles.circleBtn}
                onPress={() => toggleSave(program.id)}
                accessibilityLabel={isSaved ? "Remove from bookmarks" : "Save to bookmarks"}
              >
                <Ionicons
                  name={isSaved ? "bookmark" : "bookmark-outline"}
                  size={22}
                  color={isSaved ? "#EAB308" : "#FFFFFF"}
                />
              </Pressable>
            </View>
            
            <View style={styles.bannerContent}>
              <View style={styles.bannerTopRow}>
                <View style={[styles.rankingBadge, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
                  <Text style={styles.rankingBadgeText}>{program.ranking}</Text>
                </View>
                <Text style={styles.bannerFlag}>{program.countryFlag}</Text>
              </View>

              <View style={styles.universityHeaderRow}>
                <View style={styles.emblemContainer}>
                  <Text style={[styles.emblemText, { color: program.accentColor }]}>{initials}</Text>
                </View>
                <View style={styles.universityTitleContainer}>
                  <Text style={[styles.bannerUniversity, isTablet && styles.tabletBannerUniversity]}>
                    {program.university}
                  </Text>
                  <View style={styles.bannerCountryContainer}>
                    <Ionicons name="location" size={16} color="rgba(255, 255, 255, 0.8)" />
                    <Text style={styles.bannerCountryText}>{program.country}</Text>
                  </View>
                </View>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        {/* Core Layout container */}
        <View style={[styles.detailsContainer, isTablet && styles.tabletDetailsContainer]}>
          
          {/* Tagline */}
          <Text style={styles.tagline}>"{program.tagline}"</Text>

          {/* Key Facts Section */}
          <Text style={styles.sectionTitle}>Overview & Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Ionicons name="cash-outline" size={24} color={program.accentColor} />
              <Text style={styles.statLabel}>Tuition Fee</Text>
              <Text style={styles.statValue}>{program.tuitionFee}</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="time-outline" size={24} color={program.accentColor} />
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statValue}>{program.duration}</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="calendar-outline" size={24} color={program.accentColor} />
              <Text style={styles.statLabel}>Intake Terms</Text>
              <Text style={styles.statValue}>{program.intakes.join(', ')}</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="ribbon-outline" size={24} color={program.accentColor} />
              <Text style={styles.statLabel}>Requirements</Text>
              <Text style={styles.statValue}>{program.requirements}</Text>
            </View>
          </View>

          {/* Description Section */}
          <Text style={styles.sectionTitle}>About the Program</Text>
          <Text style={styles.detailedDescription}>{program.detailedDescription}</Text>

          {/* Popular Courses Section */}
          <Text style={styles.sectionTitle}>Popular Fields of Study</Text>
          <View style={styles.coursesContainer}>
            {program.popularCourses.map((course, index) => (
              <View key={index} style={[styles.courseBadge, { borderColor: program.accentColor }]}>
                <Text style={[styles.courseText, { color: program.accentColor }]}>{course}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Action Footer */}
      <View style={styles.footer}>
        <Pressable
          style={[styles.applyButton, { backgroundColor: program.accentColor }]}
          onPress={handleApplyPress}
        >
          <Text style={styles.applyButtonText}>Apply / Inquire Now</Text>
          <Ionicons name="paper-plane" size={18} color="#FFFFFF" style={styles.applyButtonIcon} />
        </Pressable>
      </View>

      {/* Interactive Admission Inquiry Modal / Slide-up Sheet */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.modalOverlay}
        >
          <Pressable style={styles.modalDismissArea} onPress={() => setModalVisible(false)} />
          <View style={styles.modalSheet}>
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Apply to {initials}</Text>
              <Pressable onPress={() => setModalVisible(false)} style={styles.closeModalButton}>
                <Ionicons name="close" size={24} color="#64748B" />
              </Pressable>
            </View>

            {success ? (
              /* Success Anim / View */
              <View style={styles.successContainer}>
                <View style={[styles.successIconWrapper, { backgroundColor: program.bannerColor }]}>
                  <Ionicons name="checkmark-circle" size={64} color={program.accentColor} />
                </View>
                <Text style={styles.successTitle}>Application Submitted!</Text>
                <Text style={styles.successSubtitle}>
                  Your inquiry has been successfully sent to {program.university}. An advisor will email you shortly.
                </Text>
              </View>
            ) : (
              /* Form Fields */
              <ScrollView contentContainerStyle={styles.formContainer} showsVerticalScrollIndicator={false}>
                <Text style={styles.formInstructions}>
                  Fill in your details below to request a call and check eligibility criteria.
                </Text>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Full Name</Text>
                  <TextInput
                    style={[styles.input, errors.name && styles.inputError]}
                    placeholder="Enter your name"
                    value={name}
                    onChangeText={setName}
                  />
                  {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Email Address</Text>
                  <TextInput
                    style={[styles.input, errors.email && styles.inputError]}
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                  />
                  {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Phone Number (Optional)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="+1 (555) 000-0000"
                    keyboardType="phone-pad"
                    value={phone}
                    onChangeText={setPhone}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Preferred Subject Field</Text>
                  <View style={styles.courseSelectors}>
                    {program.popularCourses.map((course) => {
                      const isSelected = selectedCourse === course;
                      return (
                        <Pressable
                          key={course}
                          style={[
                            styles.courseOption,
                            isSelected && { backgroundColor: program.accentColor, borderColor: program.accentColor }
                          ]}
                          onPress={() => setSelectedCourse(course)}
                        >
                          <Text
                            style={[
                              styles.courseOptionText,
                              isSelected && { color: '#FFFFFF' }
                            ]}
                          >
                            {course}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                <Pressable
                  style={[styles.submitButton, { backgroundColor: program.accentColor }]}
                  onPress={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? (
                    <ActivityIndicator color="#FFFFFF" size="small" />
                  ) : (
                    <>
                      <Text style={styles.submitButtonText}>Submit Application</Text>
                      <Ionicons name="arrow-forward" size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
                    </>
                  )}
                </Pressable>
              </ScrollView>
            )}
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerBanner: {
    height: 250,
    width: '100%',
  },
  bannerOverlayGradient: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 44 : 24,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerNavRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: 8,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerContent: {
    marginBottom: 24,
  },
  bannerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  rankingBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  rankingBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  bannerFlag: {
    fontSize: 32,
  },
  universityHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emblemContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  emblemText: {
    fontSize: 14,
    fontWeight: '800',
  },
  universityTitleContainer: {
    flex: 1,
  },
  bannerUniversity: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 2,
  },
  tabletBannerUniversity: {
    fontSize: 28,
  },
  bannerCountryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerCountryText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  detailsContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  tabletDetailsContainer: {
    paddingHorizontal: 40,
  },
  tagline: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#475569',
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 16,
    marginBottom: 12,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '700',
  },
  detailedDescription: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 24,
    marginBottom: 16,
  },
  coursesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  courseBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    backgroundColor: '#FFFFFF',
  },
  courseText: {
    fontSize: 13,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  applyButton: {
    height: 52,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  applyButtonIcon: {
    marginLeft: 8,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'flex-end',
  },
  modalDismissArea: {
    flex: 1,
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0F172A',
  },
  closeModalButton: {
    padding: 4,
  },
  formContainer: {
    paddingVertical: 16,
  },
  formInstructions: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 20,
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#0F172A',
  },
  inputError: {
    borderColor: '#EF4444',
  },
  errorText: {
    fontSize: 12,
    color: '#EF4444',
    marginTop: 4,
  },
  courseSelectors: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  courseOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#F8FAFC',
  },
  courseOptionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  submitButton: {
    height: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 16,
  },
  successIconWrapper: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
  },
});
export default DetailsScreen;
