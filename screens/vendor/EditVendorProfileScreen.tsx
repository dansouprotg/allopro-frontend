import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Briefcase, Camera, Clock, Info, Phone, Star, X } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import {
  COLORS,
  FONTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';
import { useAuth } from '../../store/authStore';
import { API_BASE_URL, API_ENDPOINTS, createApiUrl } from '../../services/api';
import { uploadToCloudinary } from '../../services/cloudinaryService';
import { SkeletonItem } from '../../components/SkeletonLoader';
import { ScreenHeader } from '../../components/ui/ScreenHeader';
import { Sheet } from '../../components/ui/Sheet';
import { Chip } from '../../components/ui/Chip';
import { Button } from '../../components/ui/Button';

const EditVendorProfileScreen = ({ navigation }: any) => {
  const { token } = useAuth();
  const insets = useSafeAreaInsets();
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
          Authorization: `Bearer ${token}`,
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
        setFormData((prev) => ({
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
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const toggleSpecialty = (name: string) => {
    setFormData((prev) => {
      if (prev.specialties.includes(name)) {
        return { ...prev, specialties: prev.specialties.filter((s) => s !== name) };
      }
      return { ...prev, specialties: [...prev.specialties, name] };
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Profile updated successfully',
        });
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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 20) + 16 }}
        >
          <ScreenHeader
            onBack={() => navigation.goBack()}
            title="Business Profile"
            subtitle="Showcase your trade and specialties"
            rightSlot={
              <TouchableOpacity
                onPress={handleSave}
                disabled={isSaving}
                style={styles.savePill}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color={COLORS.white} />
                ) : (
                  <Text style={styles.saveText}>Save</Text>
                )}
              </TouchableOpacity>
            }
          />

          <Sheet>
            {isLoading ? (
              <View style={{ gap: 16 }}>
                <SkeletonItem width={140} height={16} borderRadius={6} />
                <SkeletonItem width="100%" height={100} borderRadius={RADII.card} />
                <SkeletonItem width="100%" height={52} borderRadius={RADII.input} />
                <SkeletonItem width="100%" height={52} borderRadius={RADII.input} />
              </View>
            ) : (
              <>
                <View style={styles.card}>
                  <Text style={styles.sectionTitle}>Service Images (Up to 5)</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {formData.images.map((img, index) => (
                      <View key={index} style={styles.imageWrapper}>
                        <Image source={{ uri: img }} style={styles.image} />
                        <TouchableOpacity
                          style={styles.removeBadge}
                          onPress={() => removeImage(index)}
                        >
                          <X size={12} color={COLORS.white} />
                        </TouchableOpacity>
                      </View>
                    ))}
                    {formData.images.length < 5 ? (
                      <TouchableOpacity style={styles.addImageButton} onPress={handlePickImage}>
                        <Camera size={24} color={COLORS.primary} />
                        <Text style={styles.addImageText}>Add</Text>
                      </TouchableOpacity>
                    ) : null}
                  </ScrollView>
                </View>

                <View style={styles.card}>
                  <Text style={styles.sectionTitle}>Business Details</Text>

                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Profession / Title</Text>
                    <View style={styles.inputWrapper}>
                      <Briefcase size={18} color={COLORS.primary} style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        value={formData.profession}
                        onChangeText={(t) => setFormData((p) => ({ ...p, profession: t }))}
                        placeholder="e.g. Master Plumber"
                        placeholderTextColor={COLORS.textMuted}
                      />
                    </View>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Business Phone</Text>
                    <View style={styles.inputWrapper}>
                      <Phone size={18} color={COLORS.primary} style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        value={formData.businessPhone}
                        onChangeText={(t) => setFormData((p) => ({ ...p, businessPhone: t }))}
                        placeholder="Business contact number"
                        placeholderTextColor={COLORS.textMuted}
                        keyboardType="phone-pad"
                      />
                    </View>
                  </View>

                  <View style={styles.row}>
                    <View style={[styles.inputGroup, { flex: 1 }]}>
                      <Text style={styles.label}>Experience (Yrs)</Text>
                      <View style={styles.inputWrapper}>
                        <Star size={18} color={COLORS.accent} style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.yearsOfExperience}
                          onChangeText={(t) =>
                            setFormData((p) => ({ ...p, yearsOfExperience: t }))
                          }
                          placeholder="5"
                          placeholderTextColor={COLORS.textMuted}
                          keyboardType="numeric"
                        />
                      </View>
                    </View>
                    <View style={[styles.inputGroup, { flex: 1.4 }]}>
                      <Text style={styles.label}>Work Hours</Text>
                      <View style={styles.inputWrapper}>
                        <Clock size={18} color={COLORS.primary} style={styles.inputIcon} />
                        <TextInput
                          style={styles.input}
                          value={formData.workHours}
                          onChangeText={(t) => setFormData((p) => ({ ...p, workHours: t }))}
                          placeholder="8am - 6pm"
                          placeholderTextColor={COLORS.textMuted}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={[styles.inputGroup, { marginBottom: 0 }]}>
                    <Text style={styles.label}>About Your Service</Text>
                    <View
                      style={[
                        styles.inputWrapper,
                        { alignItems: 'flex-start', minHeight: 100 },
                      ]}
                    >
                      <Info
                        size={18}
                        color={COLORS.primary}
                        style={[styles.inputIcon, { marginTop: 14 }]}
                      />
                      <TextInput
                        style={[styles.input, { height: 96, textAlignVertical: 'top' }]}
                        value={formData.description}
                        onChangeText={(t) => setFormData((p) => ({ ...p, description: t }))}
                        placeholder="Describe what you do..."
                        placeholderTextColor={COLORS.textMuted}
                        multiline
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.card}>
                  <Text style={styles.sectionTitle}>Specialties</Text>
                  <View style={styles.chipContainer}>
                    {availableServices.map((service) => (
                      <Chip
                        key={service.id}
                        label={service.name}
                        active={formData.specialties.includes(service.name)}
                        onPress={() => toggleSpecialty(service.name)}
                      />
                    ))}
                  </View>
                </View>

                <Button
                  title="Save Business Profile"
                  variant="primary"
                  loading={isSaving}
                  onPress={handleSave}
                />
              </>
            )}
          </Sheet>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  savePill: {
    minHeight: 40,
    paddingHorizontal: 16,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveText: {
    color: COLORS.white,
    ...FONTS.bold,
    fontSize: 13.5,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADII.card,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    marginBottom: SPACING.lg,
    ...SHADOWS.soft,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 17,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  imageWrapper: {
    position: 'relative',
    marginRight: 10,
  },
  image: {
    width: 96,
    height: 96,
    borderRadius: RADII.md,
  },
  removeBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addImageButton: {
    width: 96,
    height: 96,
    borderRadius: RADII.md,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1.5,
    borderColor: COLORS.primaryLight,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  addImageText: {
    fontSize: 12,
    color: COLORS.primaryDeep,
    ...FONTS.bold,
  },
  inputGroup: {
    marginBottom: SPACING.md,
  },
  label: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textInk,
    ...FONTS.bold,
    marginBottom: SPACING.xs,
  },
  inputWrapper: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: RADII.input,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
  },
  inputIcon: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    paddingVertical: 11,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});

export default EditVendorProfileScreen;
