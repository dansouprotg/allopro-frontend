import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Camera, X, Plus, Save, Briefcase, Clock, Phone, Info, Star } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import { COLORS, SIZES, SHADOWS, FONTS } from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { API_BASE_URL, API_ENDPOINTS, createApiUrl } from '../../services/api';
import { uploadToCloudinary } from '../../services/cloudinaryService';
import i18n from '../../utils/i18n';
import { SkeletonItem } from '../../components/SkeletonLoader';

const EditVendorProfileScreen = ({ navigation }: any) => {
  const { user, token } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    profession: '',
    description: '',
    yearsOfExperience: '',
    workHours: '',
    businessPhone: '',
    specialties: [] as string[],
    images: [] as string[],
  });

  const [availableServices, setAvailableServices] = useState<any[]>([]);

  useEffect(() => {
    fetchProfile();
    fetchServices();
  }, []);

  const fetchProfile = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/profile`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.user && data.user.profile) {
        const p = data.user.profile;
        setFormData({
          profession: p.profession || '',
          description: p.description || '',
          yearsOfExperience: p.yearsOfExperience?.toString() || '',
          workHours: p.workHours || '',
          businessPhone: p.businessPhone || data.user.phone || '',
          specialties: p.specialties || [],
          images: p.images || [],
        });
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to load profile' });
    } finally {
      setIsLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const response = await fetch(createApiUrl(API_ENDPOINTS.SERVICES));
      const data = await response.json();
      if (data.services) {
        setAvailableServices(data.services);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handlePickImage = async () => {
    if (formData.images.length >= 5) {
      Toast.show({ type: 'info', text1: 'Limit reached', text2: 'Maximum 5 images allowed' });
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      try {
        setIsSaving(true);
        const cloudinaryUrl = await uploadToCloudinary(uri);
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, cloudinaryUrl],
        }));
        Toast.show({ type: 'success', text1: 'Uploaded', text2: 'Image added successfully' });
      } catch (error) {
        Toast.show({ type: 'error', text1: 'Upload failed', text2: 'Could not upload image' });
      } finally {
        setIsSaving(false);
      }
    }
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const toggleSpecialty = (name: string) => {
    setFormData(prev => {
      if (prev.specialties.includes(name)) {
        return { ...prev, specialties: prev.specialties.filter(s => s !== name) };
      } else {
        return { ...prev, specialties: [...prev.specialties, name] };
      }
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        Toast.show({ type: 'success', text1: 'Success', text2: 'Profile updated successfully' });
        navigation.goBack();
      } else {
        throw new Error('Update failed');
      }
    } catch (error) {
      console.error('Save error:', error);
      Toast.show({ type: 'error', text1: 'Error', text2: 'Failed to save changes' });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <X size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Vendor Profile</Text>
          <View style={{ width: 40 }} />
        </View>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Images Section */}
          <View style={styles.section}>
            <SkeletonItem width={120} height={16} borderRadius={4} style={{ marginBottom: 12 }} />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <SkeletonItem width={100} height={100} borderRadius={8} />
              <SkeletonItem width={100} height={100} borderRadius={8} />
            </View>
          </View>
          {/* Details Section */}
          <View style={styles.section}>
            <SkeletonItem width={120} height={16} borderRadius={4} style={{ marginBottom: 12 }} />
            <SkeletonItem width="100%" height={48} borderRadius={8} style={{ marginBottom: 16 }} />
            <SkeletonItem width="100%" height={48} borderRadius={8} style={{ marginBottom: 16 }} />
            <SkeletonItem width="100%" height={100} borderRadius={8} />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <X size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Vendor Profile</Text>
          <TouchableOpacity onPress={handleSave} disabled={isSaving}>
            {isSaving ? (
              <ActivityIndicator size="small" color={COLORS.primary} />
            ) : (
              <Text style={styles.saveText}>Save</Text>
            )}
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Images Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Service Images (Up to 5)</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagesContainer}>
              {formData.images.map((img, index) => (
                <View key={index} style={styles.imageWrapper}>
                  <Image source={{ uri: img }} style={styles.image} />
                  <TouchableOpacity style={styles.removeBadge} onPress={() => removeImage(index)}>
                    <X size={12} color={COLORS.white} />
                  </TouchableOpacity>
                </View>
              ))}
              {formData.images.length < 5 && (
                <TouchableOpacity style={styles.addImageButton} onPress={handlePickImage}>
                  <Camera size={24} color={COLORS.textMuted} />
                  <Text style={styles.addImageText}>Add</Text>
                </TouchableOpacity>
              )}
            </ScrollView>
          </View>

          {/* Basic Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Business Details</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Profession / Title</Text>
              <View style={styles.inputWrapper}>
                <Briefcase size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={formData.profession}
                  onChangeText={(t) => setFormData(p => ({ ...p, profession: t }))}
                  placeholder="e.g. Master Plumber"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Business Phone</Text>
              <View style={styles.inputWrapper}>
                <Phone size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={formData.businessPhone}
                  onChangeText={(t) => setFormData(p => ({ ...p, businessPhone: t }))}
                  placeholder="Business contact number"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 10 }]}>
                <Text style={styles.label}>Experience (Years)</Text>
                <View style={styles.inputWrapper}>
                  <Star size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    value={formData.yearsOfExperience}
                    onChangeText={(t) => setFormData(p => ({ ...p, yearsOfExperience: t }))}
                    placeholder="e.g. 5"
                    keyboardType="numeric"
                  />
                </View>
              </View>
              <View style={[styles.inputGroup, { flex: 1.5 }]}>
                <Text style={styles.label}>Work Hours</Text>
                <View style={styles.inputWrapper}>
                  <Clock size={18} color={COLORS.textMuted} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    value={formData.workHours}
                    onChangeText={(t) => setFormData(p => ({ ...p, workHours: t }))}
                    placeholder="e.g. 8am - 6pm"
                  />
                </View>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>About Your Service</Text>
              <View style={[styles.inputWrapper, { alignItems: 'flex-start', height: 100 }]}>
                <Info size={18} color={COLORS.textMuted} style={[styles.inputIcon, { marginTop: 12 }]} />
                <TextInput
                  style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
                  value={formData.description}
                  onChangeText={(t) => setFormData(p => ({ ...p, description: t }))}
                  placeholder="Describe what you do..."
                  multiline
                />
              </View>
            </View>
          </View>

          {/* Specialties */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Specialties</Text>
            <View style={styles.chipContainer}>
              {availableServices.map((service) => (
                <TouchableOpacity
                  key={service.id}
                  style={[
                    styles.chip,
                    formData.specialties.includes(service.name) && styles.activeChip
                  ]}
                  onPress={() => toggleSpecialty(service.name)}
                >
                  <Text style={[
                    styles.chipText,
                    formData.specialties.includes(service.name) && styles.activeChipText
                  ]}>
                    {service.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.spacing20,
    paddingVertical: SIZES.spacing16,
    backgroundColor: COLORS.background,
    ...SHADOWS.small,
  },
  headerTitle: {
    fontSize: SIZES.lg,
    ...FONTS.bold,
    color: COLORS.textPrimary,
  },
  backButton: {
    padding: 4,
  },
  saveText: {
    color: COLORS.primary,
    ...FONTS.bold,
    fontSize: SIZES.base,
  },
  scrollContent: {
    padding: SIZES.spacing20,
  },
  section: {
    marginBottom: SIZES.spacing24,
  },
  sectionTitle: {
    fontSize: SIZES.base,
    ...FONTS.bold,
    color: COLORS.textPrimary,
    marginBottom: SIZES.spacing12,
  },
  imagesContainer: {
    flexDirection: 'row',
  },
  imageWrapper: {
    width: 100,
    height: 100,
    borderRadius: SIZES.radiusMd,
    marginRight: 12,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: SIZES.radiusMd,
  },
  removeBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: COLORS.error,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  addImageButton: {
    width: 100,
    height: 100,
    borderRadius: SIZES.radiusMd,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.textMuted,
    backgroundColor: COLORS.backgroundGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addImageText: {
    fontSize: SIZES.xs,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  inputGroup: {
    marginBottom: SIZES.spacing16,
  },
  label: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: 6,
    ...FONTS.medium,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: SIZES.spacing12,
  },
  inputIcon: {
    marginRight: SIZES.spacing10,
  },
  input: {
    flex: 1,
    paddingVertical: SIZES.spacing12,
    fontSize: SIZES.md,
    color: COLORS.textPrimary,
  },
  row: {
    flexDirection: 'row',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: SIZES.radiusFull,
    backgroundColor: COLORS.backgroundGray,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeChip: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: SIZES.xs,
    color: COLORS.textSecondary,
    ...FONTS.medium,
  },
  activeChipText: {
    color: COLORS.primary,
  },
});

export default EditVendorProfileScreen;
