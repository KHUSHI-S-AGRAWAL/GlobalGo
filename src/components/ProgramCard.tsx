import React from 'react';
import { StyleSheet, Text, View, Pressable, useWindowDimensions, ImageBackground } from 'react-native';
import { Program } from '../data/programs';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';

interface ProgramCardProps {
  program: Program;
  onPress: () => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ program, onPress }) => {
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const { savedProgramIds, toggleSave } = useApp();
  
  const isSaved = savedProgramIds.includes(program.id);

  // Extract university initials for the logo emblem
  const initials = program.university
    .split(' ')
    .filter(word => !['of', 'the', 'and', 'at'].includes(word.toLowerCase()))
    .map(word => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        isTablet && styles.tabletCard,
        pressed && styles.cardPressed
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${program.university} in ${program.country}`}
    >
      {/* University Image with subtle Gradient Overlay */}
      <ImageBackground
        source={{ uri: program.imageUrl }}
        style={styles.imageBanner}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(15, 23, 42, 0.1)', 'rgba(15, 23, 42, 0.6)']}
          style={styles.gradientOverlay}
        >
          <View style={styles.bannerOverlay}>
            {/* Logo emblem */}
            <View style={styles.emblemContainer}>
              <Text style={[styles.emblemText, { color: program.accentColor }]}>{initials}</Text>
            </View>
            
            {/* Save Button & Flag Row */}
            <View style={styles.topRightActions}>
              <Pressable
                style={styles.saveIconButton}
                onPress={(e) => {
                  e.stopPropagation(); // Avoid triggering card navigation
                  toggleSave(program.id);
                }}
                accessibilityLabel={isSaved ? "Remove from bookmarks" : "Save to bookmarks"}
              >
                <Ionicons
                  name={isSaved ? "bookmark" : "bookmark-outline"}
                  size={18}
                  color={isSaved ? "#EAB308" : "#FFFFFF"}
                />
              </Pressable>
              <Text style={styles.flagEmoji}>{program.countryFlag}</Text>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>

      <View style={styles.cardBody}>
        <View style={styles.cardHeader}>
          <View style={styles.titleContainer}>
            <Text style={[styles.universityName, isTablet && styles.tabletUniversityName]} numberOfLines={1}>
              {program.university}
            </Text>
            <View style={styles.locationContainer}>
              <Ionicons name="location-outline" size={14} color="#64748B" />
              <Text style={styles.countryName}>{program.country}</Text>
            </View>
          </View>
          <View style={[styles.badge, { backgroundColor: program.bannerColor }]}>
            <Text style={[styles.badgeText, { color: program.accentColor }]}>{program.ranking}</Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {program.description}
        </Text>

        <View style={styles.cardFooter}>
          <View style={styles.durationContainer}>
            <Ionicons name="time-outline" size={14} color="#64748B" style={styles.footerIcon} />
            <Text style={styles.footerText} numberOfLines={1}>{program.duration.split(',')[0]}</Text>
          </View>
          
          <View style={styles.feeContainer}>
            <Ionicons name="cash-outline" size={14} color="#64748B" style={styles.footerIcon} />
            <Text style={styles.footerText} numberOfLines={1}>
              {program.tuitionFee.split('/')[0]}
            </Text>
          </View>

          <View style={styles.arrowContainer}>
            <Text style={[styles.viewDetailsText, { color: program.accentColor }]}>View Details</Text>
            <Ionicons name="arrow-forward" size={14} color={program.accentColor} />
          </View>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginVertical: 10,
    marginHorizontal: 16,
    overflow: 'hidden',
    // iOS shadow
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    // Android elevation
    elevation: 4,
  },
  tabletCard: {
    marginHorizontal: 12,
  },
  cardPressed: {
    opacity: 0.95,
    transform: [{ scale: 0.98 }],
  },
  imageBanner: {
    height: 120,
    width: '100%',
  },
  gradientOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 12,
  },
  bannerOverlay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  emblemContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emblemText: {
    fontSize: 12,
    fontWeight: '800',
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  saveIconButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flagEmoji: {
    fontSize: 28,
  },
  cardBody: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  universityName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  tabletUniversityName: {
    fontSize: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryName: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 4,
    fontWeight: '500',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 12,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  feeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1.2,
    paddingHorizontal: 4,
  },
  footerIcon: {
    marginRight: 4,
  },
  footerText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  arrowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewDetailsText: {
    fontSize: 12,
    fontWeight: '700',
    marginRight: 4,
  },
});
export default ProgramCard;
